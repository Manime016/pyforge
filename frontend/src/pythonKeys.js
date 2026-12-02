// Shared Python textarea keyboard behavior. Escape then Tab leaves the editor.
export function pythonKeys(e, update) {
  const el=e.currentTarget, value=el.value, a=el.selectionStart,b=el.selectionEnd;
  if(e.key==='Escape'){el.dataset.leaveTab='yes';return}
  if(e.key==='Tab'&&el.dataset.leaveTab==='yes'){delete el.dataset.leaveTab;return}
  delete el.dataset.leaveTab;
  if(e.ctrlKey||e.metaKey||e.altKey||e.nativeEvent?.isComposing)return;
  const start=value.lastIndexOf('\n',a-1)+1;
  const before=value.slice(start,a);
  const apply=(v,x,y=x)=>{e.preventDefault();update(v);requestAnimationFrame(()=>el.setSelectionRange(x,y))};
  if(e.key==='Enter'){
    const indent=before.match(/^\s*/)[0].replace(/\t/g,'    ');
    const block=before.trimEnd().endsWith(':');
    const insert='\n'+indent+(block?'    ':'');
    apply(value.slice(0,a)+insert+value.slice(b),a+insert.length);
  }else if(e.key==='Tab'){
    if(a===b&&!e.shiftKey){const n=4-(before.length%4);apply(value.slice(0,a)+' '.repeat(n)+value.slice(b),a+n);return}
    const end=value.indexOf('\n',b>a&&value[b-1]==='\n'?b-1:b);
    const stop=end<0?value.length:end;
    const lines=value.slice(start,stop).split('\n');
    const changed=lines.map(line=>e.shiftKey?line.replace(/^(?: {1,4}|\t)/,''):'    '+line);
    const firstDelta=changed[0].length-lines[0].length;
    const replacement=changed.join('\n');
    apply(value.slice(0,start)+replacement+value.slice(stop),Math.max(start,a+firstDelta),Math.max(start,b+replacement.length-(stop-start)));
  }else if(e.key==='Backspace'&&a===b&&before.length&&/^ +$/.test(before)){
    const n=before.length%4||4;apply(value.slice(0,a-n)+value.slice(b),a-n);
  }
}
