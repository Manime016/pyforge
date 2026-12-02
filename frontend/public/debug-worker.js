importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
let runtime;
self.onmessage=async ({data})=>{
try{
runtime ||= await loadPyodide();
runtime.globals.set('_source',data.code);
const result=await runtime.runPythonAsync(`
import sys, json, io, contextlib
_frames=[]
def _trace(frame,event,arg):
    if frame.f_code.co_filename != '<learner>':
        return None
    if event in ('line','return','exception'):
        if len(_frames)>=300:
            raise RuntimeError('Trace limit reached (300 steps)')
        values={}
        for k,v in list(frame.f_locals.items())[:30]:
            if not k.startswith('__'):
                try: values[k]=repr(v)[:200]
                except Exception: values[k]='<unavailable>'
        _frames.append(dict(line=frame.f_lineno,event=event,scope=frame.f_code.co_name,variables=values))
    return _trace
_out=io.StringIO()
_error=''
try:
    with contextlib.redirect_stdout(_out):
        sys.settrace(_trace)
        exec(compile(_source,'<learner>','exec'),{'__name__':'__main__'})
except BaseException as e:
    _error=type(e).__name__+': '+str(e)
finally:
    sys.settrace(None)
json.dumps(dict(frames=_frames,output=_out.getvalue()[:10000],error=_error))
`);
self.postMessage(JSON.parse(result));
}catch(e){self.postMessage({frames:[],error:String(e),output:''})}
};
