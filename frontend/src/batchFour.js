export const batchFour = [
  {
    "id": "FastAPI-http-cache-directives",
    "track": "FastAPI",
    "level": 2,
    "title": "HTTP cache directives",
    "concept": "Private caches may store user-specific responses; shared caches must not.",
    "example": "# Worked example\ncache(60)=='private, max-age=60'",
    "task": "Build a private cache directive for a nonnegative TTL.",
    "starter": "def cache(ttl):\n    pass",
    "hint": "Private caches may store user-specific responses; shared caches must not.",
    "solution": "def cache(ttl):\n    return f'private, max-age={ttl}'",
    "tests": "assert cache(60)=='private, max-age=60'\nassert cache(0)=='private, max-age=0'",
    "question": "Which principle applies to http cache directives?",
    "options": [
      "Private caches may store user-specific responses; shared caches must not.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-conditional-response-status",
    "track": "FastAPI",
    "level": 2,
    "title": "Conditional response status",
    "concept": "A matching validator permits a response without retransmitting the body.",
    "example": "# Worked example\nconditional('a','a')==304",
    "task": "Choose 304 for a matching strong ETag on a GET request.",
    "starter": "def conditional(current,received):\n    pass",
    "hint": "A matching validator permits a response without retransmitting the body.",
    "solution": "def conditional(current,received):\n    return 304 if current==received else 200",
    "tests": "assert conditional('a','a')==304\nassert conditional('a','b')==200",
    "question": "Which principle applies to conditional response status?",
    "options": [
      "Ignore input constraints",
      "A matching validator permits a response without retransmitting the body.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-http-range-parsing",
    "track": "FastAPI",
    "level": 2,
    "title": "HTTP range parsing",
    "concept": "Partial content uses inclusive offsets; this exercise supports explicit start ranges only.",
    "example": "# Worked example\nbyte_range('bytes=2-5',10)==(2,5)",
    "task": "Parse a single explicit inclusive byte range within a nonempty resource; return None for invalid input.",
    "starter": "def byte_range(header,size):\n    pass",
    "hint": "Partial content uses inclusive offsets; this exercise supports explicit start ranges only.",
    "solution": "def byte_range(header,size):\n    import re\n    m=re.fullmatch(r'bytes=(\\d+)-(\\d*)',header)\n    if not m: return None\n    start=int(m[1]); end=int(m[2]) if m[2] else size-1\n    return (start,min(end,size-1)) if start<size and end>=start else None",
    "tests": "assert byte_range('bytes=2-5',10)==(2,5)\nassert byte_range('bytes=9-',10)==(9,9)\nassert byte_range('bytes=10-',10) is None",
    "question": "Which principle applies to http range parsing?",
    "options": [
      "Partial content uses inclusive offsets; this exercise supports explicit start ranges only.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-upload-size-limits",
    "track": "FastAPI",
    "level": 2,
    "title": "Upload size limits",
    "concept": "Enforce limits during streaming rather than trusting Content-Length.",
    "example": "# Worked example\nfits([b'ab',b'c'],3)",
    "task": "Check cumulative streamed chunk sizes against a byte limit.",
    "starter": "def fits(chunks,limit):\n    pass",
    "hint": "Enforce limits during streaming rather than trusting Content-Length.",
    "solution": "def fits(chunks,limit):\n    total=0\n    for chunk in chunks:\n        total+=len(chunk)\n        if total>limit: return False\n    return True",
    "tests": "assert fits([b'ab',b'c'],3)\nassert not fits([b'ab',b'c'],2)\nassert fits([],0)",
    "question": "Which principle applies to upload size limits?",
    "options": [
      "Ignore input constraints",
      "Enforce limits during streaming rather than trusting Content-Length.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-safe-upload-names",
    "track": "FastAPI",
    "level": 2,
    "title": "Safe upload names",
    "concept": "Use server-generated storage keys and independently validate file contents in production.",
    "example": "# Worked example\nsafe_name('photo-1.png')",
    "task": "Accept only simple ASCII filenames with a permitted extension.",
    "starter": "def safe_name(name):\n    pass",
    "hint": "Use server-generated storage keys and independently validate file contents in production.",
    "solution": "def safe_name(name):\n    import re\n    return bool(re.fullmatch(r'[A-Za-z0-9_-]+\\.(png|jpg|pdf)',name))",
    "tests": "assert safe_name('photo-1.png')\nassert not safe_name('../a.png')\nassert not safe_name('a.exe')",
    "question": "Which principle applies to safe upload names?",
    "options": [
      "Use server-generated storage keys and independently validate file contents in production.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-password-hashing-and-salt",
    "track": "FastAPI",
    "level": 2,
    "title": "Password hashing and salt",
    "concept": "Password storage needs a slow salted KDF; use a vetted password hashing library in production.",
    "example": "# Worked example\nlen(derive('abc',b'salt'))==32",
    "task": "Derive a 32-byte PBKDF2 hash using supplied salt and 600000 iterations.",
    "starter": "def derive(password,salt):\n    pass",
    "hint": "Password storage needs a slow salted KDF; use a vetted password hashing library in production.",
    "solution": "def derive(password,salt):\n    import hashlib\n    return hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000)",
    "tests": "assert len(derive('abc',b'salt'))==32\nassert derive('abc',b'a')!=derive('abc',b'b')",
    "question": "Which principle applies to password hashing and salt?",
    "options": [
      "Ignore input constraints",
      "Password storage needs a slow salted KDF; use a vetted password hashing library in production.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-token-expiry-checks",
    "track": "FastAPI",
    "level": 2,
    "title": "Token expiry checks",
    "concept": "JWT time claims are not a substitute for signature, issuer and audience validation.",
    "example": "# Worked example\nactive({'exp':10},9)",
    "task": "Check expiry and not-before claims at a supplied timestamp after signature verification.",
    "starter": "def active(claims,now):\n    pass",
    "hint": "JWT time claims are not a substitute for signature, issuer and audience validation.",
    "solution": "def active(claims,now):\n    return claims.get('nbf',0)<=now<claims.get('exp',0)",
    "tests": "assert active({'exp':10},9)\nassert not active({'exp':10},10)\nassert not active({'exp':20,'nbf':10},9)",
    "question": "Which principle applies to token expiry checks?",
    "options": [
      "JWT time claims are not a substitute for signature, issuer and audience validation.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-scope-authorization",
    "track": "FastAPI",
    "level": 2,
    "title": "Scope authorization",
    "concept": "Scopes express capabilities rather than user identity.",
    "example": "# Worked example\nscopes(['read','write'],['read'])",
    "task": "Check that every required scope is granted.",
    "starter": "def scopes(granted,required):\n    pass",
    "hint": "Scopes express capabilities rather than user identity.",
    "solution": "def scopes(granted,required):\n    return set(required)<=set(granted)",
    "tests": "assert scopes(['read','write'],['read'])\nassert not scopes(['read'],['write'])\nassert scopes([],[])",
    "question": "Which principle applies to scope authorization?",
    "options": [
      "Ignore input constraints",
      "Scopes express capabilities rather than user identity.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-role-permission-mapping",
    "track": "FastAPI",
    "level": 2,
    "title": "Role permission mapping",
    "concept": "Resolve roles into permissions and deny unknown roles by default.",
    "example": "# Worked example\npermissions(['a','b'],{'a':['read'],'b':['write']})=={'read','write'}",
    "task": "Combine permissions from known roles.",
    "starter": "def permissions(roles,mapping):\n    pass",
    "hint": "Resolve roles into permissions and deny unknown roles by default.",
    "solution": "def permissions(roles,mapping):\n    return set().union(*(mapping.get(r,[]) for r in roles))",
    "tests": "assert permissions(['a','b'],{'a':['read'],'b':['write']})=={'read','write'}\nassert permissions(['unknown'],{})==set()",
    "question": "Which principle applies to role permission mapping?",
    "options": [
      "Resolve roles into permissions and deny unknown roles by default.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-tenant-isolation",
    "track": "FastAPI",
    "level": 2,
    "title": "Tenant isolation",
    "concept": "Tenant restrictions belong in every relevant database query.",
    "example": "# Worked example\ntenant_rows([{'tenant_id':1},{'tenant_id':2}],1)==[{'tenant_id':1}]",
    "task": "Filter records by the authenticated tenant ID.",
    "starter": "def tenant_rows(rows,tenant):\n    pass",
    "hint": "Tenant restrictions belong in every relevant database query.",
    "solution": "def tenant_rows(rows,tenant):\n    return [r for r in rows if r['tenant_id']==tenant]",
    "tests": "assert tenant_rows([{'tenant_id':1},{'tenant_id':2}],1)==[{'tenant_id':1}]\nassert tenant_rows([],1)==[]",
    "question": "Which principle applies to tenant isolation?",
    "options": [
      "Ignore input constraints",
      "Tenant restrictions belong in every relevant database query.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-mass-assignment-prevention",
    "track": "FastAPI",
    "level": 2,
    "title": "Mass assignment prevention",
    "concept": "Never blindly copy arbitrary request fields onto a database model.",
    "example": "# Worked example\nwritable({'name':'a','admin':True},{'name'})=={'name':'a'}",
    "task": "Allowlist writable fields from an incoming payload.",
    "starter": "def writable(payload,fields):\n    pass",
    "hint": "Never blindly copy arbitrary request fields onto a database model.",
    "solution": "def writable(payload,fields):\n    return {k:v for k,v in payload.items() if k in fields}",
    "tests": "assert writable({'name':'a','admin':True},{'name'})=={'name':'a'}\nassert writable({'admin':True},set())=={}",
    "question": "Which principle applies to mass assignment prevention?",
    "options": [
      "Never blindly copy arbitrary request fields onto a database model.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-parameterized-sql-queries",
    "track": "FastAPI",
    "level": 2,
    "title": "Parameterized SQL queries",
    "concept": "Bind data separately from SQL syntax; placeholder style depends on the driver.",
    "example": "# Worked example\nlookup('a@b')[1]==('a@b',)",
    "task": "Return a SQLite query and bound parameters for a user lookup.",
    "starter": "def lookup(email):\n    pass",
    "hint": "Bind data separately from SQL syntax; placeholder style depends on the driver.",
    "solution": "def lookup(email):\n    return ('SELECT id FROM users WHERE email = ?', (email,))",
    "tests": "assert lookup('a@b')[1]==('a@b',)\nassert lookup(\"x' OR 1=1\")[0]=='SELECT id FROM users WHERE email = ?'",
    "question": "Which principle applies to parameterized sql queries?",
    "options": [
      "Ignore input constraints",
      "Bind data separately from SQL syntax; placeholder style depends on the driver.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-unique-constraint-conflicts",
    "track": "FastAPI",
    "level": 2,
    "title": "Unique constraint conflicts",
    "concept": "A database unique constraint is required to prevent concurrent duplicate inserts.",
    "example": "# Worked example\ninsert_email({'a'},'a')==(409,{'a'})",
    "task": "Simulate unique email insertion without mutating the input set.",
    "starter": "def insert_email(existing,email):\n    pass",
    "hint": "A database unique constraint is required to prevent concurrent duplicate inserts.",
    "solution": "def insert_email(existing,email):\n    if email in existing: return 409,existing.copy()\n    return 201,existing|{email}",
    "tests": "assert insert_email({'a'},'a')==(409,{'a'})\nassert insert_email(set(),'b')==(201,{'b'})",
    "question": "Which principle applies to unique constraint conflicts?",
    "options": [
      "A database unique constraint is required to prevent concurrent duplicate inserts.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-optimistic-version-checks",
    "track": "FastAPI",
    "level": 2,
    "title": "Optimistic version checks",
    "concept": "Use an atomic conditional UPDATE in production to avoid lost writes.",
    "example": "# Worked example\nversioned({'value':1,'version':2},2,3)==(200,{'value':3,'version':3})",
    "task": "Apply an update only when the expected record version matches.",
    "starter": "def versioned(record,expected,value):\n    pass",
    "hint": "Use an atomic conditional UPDATE in production to avoid lost writes.",
    "solution": "def versioned(record,expected,value):\n    if record['version']!=expected: return 409,record.copy()\n    return 200,{'value':value,'version':expected+1}",
    "tests": "assert versioned({'value':1,'version':2},2,3)==(200,{'value':3,'version':3})\nassert versioned({'value':1,'version':2},1,3)[0]==409",
    "question": "Which principle applies to optimistic version checks?",
    "options": [
      "Ignore input constraints",
      "Use an atomic conditional UPDATE in production to avoid lost writes.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-soft-deletion-filtering",
    "track": "FastAPI",
    "level": 2,
    "title": "Soft deletion filtering",
    "concept": "Soft-deleted rows remain stored but should be excluded from ordinary reads.",
    "example": "# Worked example\nvisible([{'deleted_at':None},{'deleted_at':'now'}])==[{'deleted_at':None}]",
    "task": "Return records whose deletion timestamp is None.",
    "starter": "def visible(rows):\n    pass",
    "hint": "Soft-deleted rows remain stored but should be excluded from ordinary reads.",
    "solution": "def visible(rows):\n    return [r for r in rows if r.get('deleted_at') is None]",
    "tests": "assert visible([{'deleted_at':None},{'deleted_at':'now'}])==[{'deleted_at':None}]\nassert visible([])==[]",
    "question": "Which principle applies to soft deletion filtering?",
    "options": [
      "Soft-deleted rows remain stored but should be excluded from ordinary reads.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-n-plus-one-query-planning",
    "track": "FastAPI",
    "level": 3,
    "title": "N plus one query planning",
    "concept": "Batch related data instead of querying once for every parent.",
    "example": "# Worked example\ngroup_children([{'parent_id':1},{'parent_id':1}])=={1:[{'parent_id':1},{'parent_id':1}]}",
    "task": "Group child records by parent ID in one pass.",
    "starter": "def group_children(rows):\n    pass",
    "hint": "Batch related data instead of querying once for every parent.",
    "solution": "def group_children(rows):\n    out={}\n    for r in rows: out.setdefault(r['parent_id'],[]).append(r)\n    return out",
    "tests": "assert group_children([{'parent_id':1},{'parent_id':1}])=={1:[{'parent_id':1},{'parent_id':1}]}\nassert group_children([])=={}",
    "question": "Which principle applies to n plus one query planning?",
    "options": [
      "Ignore input constraints",
      "Batch related data instead of querying once for every parent.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-transactional-balance-transfer",
    "track": "FastAPI",
    "level": 3,
    "title": "Transactional balance transfer",
    "concept": "Both balance changes must commit atomically in a real database transaction.",
    "example": "# Worked example\ntransfer({'a':5,'b':1},'a','b',3)=={'a':2,'b':4}",
    "task": "Simulate a positive transfer between distinct accounts without partial mutation.",
    "starter": "def transfer(balances,a,b,amount):\n    pass",
    "hint": "Both balance changes must commit atomically in a real database transaction.",
    "solution": "def transfer(balances,a,b,amount):\n    out=balances.copy()\n    if a==b or amount<=0 or a not in out or b not in out or out[a]<amount: return out\n    out[a]-=amount\n    out[b]+=amount\n    return out",
    "tests": "assert transfer({'a':5,'b':1},'a','b',3)=={'a':2,'b':4}\nassert transfer({'a':1,'b':1},'a','b',3)=={'a':1,'b':1}",
    "question": "Which principle applies to transactional balance transfer?",
    "options": [
      "Both balance changes must commit atomically in a real database transaction.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-outbox-event-construction",
    "track": "FastAPI",
    "level": 3,
    "title": "Outbox event construction",
    "concept": "Persist the business update and outbox event in the same transaction.",
    "example": "# Worked example\noutbox('1',{'x':2})['status']=='pending'",
    "task": "Construct a pending outbox event from an ID and payload.",
    "starter": "def outbox(event_id,payload):\n    pass",
    "hint": "Persist the business update and outbox event in the same transaction.",
    "solution": "def outbox(event_id,payload):\n    return {'id':event_id,'payload':payload.copy(),'status':'pending','attempts':0}",
    "tests": "assert outbox('1',{'x':2})['status']=='pending'\nassert outbox('1',{})['attempts']==0",
    "question": "Which principle applies to outbox event construction?",
    "options": [
      "Ignore input constraints",
      "Persist the business update and outbox event in the same transaction.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-dead-letter-decisions",
    "track": "FastAPI",
    "level": 3,
    "title": "Dead letter decisions",
    "concept": "Bound retries and retain permanently failed messages for investigation.",
    "example": "# Worked example\ndelivery(3,3)=='dead-letter'",
    "task": "Choose retry or dead-letter after a failed delivery.",
    "starter": "def delivery(attempts,max_attempts):\n    pass",
    "hint": "Bound retries and retain permanently failed messages for investigation.",
    "solution": "def delivery(attempts,max_attempts):\n    return 'dead-letter' if attempts>=max_attempts else 'retry'",
    "tests": "assert delivery(3,3)=='dead-letter'\nassert delivery(1,3)=='retry'",
    "question": "Which principle applies to dead letter decisions?",
    "options": [
      "Bound retries and retain permanently failed messages for investigation.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-event-deduplication",
    "track": "FastAPI",
    "level": 3,
    "title": "Event deduplication",
    "concept": "At-least-once delivery requires idempotent consumers and durable deduplication.",
    "example": "# Worked example\ndedupe([{'id':1},{'id':1},{'id':2}])==[{'id':1},{'id':2}]",
    "task": "Keep only the first occurrence of each event ID.",
    "starter": "def dedupe(events):\n    pass",
    "hint": "At-least-once delivery requires idempotent consumers and durable deduplication.",
    "solution": "def dedupe(events):\n    seen=set(); out=[]\n    for e in events:\n        if e['id'] not in seen: seen.add(e['id']); out.append(e)\n    return out",
    "tests": "assert dedupe([{'id':1},{'id':1},{'id':2}])==[{'id':1},{'id':2}]\nassert dedupe([])==[]",
    "question": "Which principle applies to event deduplication?",
    "options": [
      "Ignore input constraints",
      "At-least-once delivery requires idempotent consumers and durable deduplication.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-circuit-breaker-state",
    "track": "FastAPI",
    "level": 3,
    "title": "Circuit breaker state",
    "concept": "Stop repeatedly calling an unhealthy dependency; allow controlled recovery probes.",
    "example": "# Worked example\nbreaker(3,3,1,5)=='open'",
    "task": "Choose open, half-open or closed from failures and elapsed cooldown.",
    "starter": "def breaker(failures,threshold,elapsed,cooldown):\n    pass",
    "hint": "Stop repeatedly calling an unhealthy dependency; allow controlled recovery probes.",
    "solution": "def breaker(failures,threshold,elapsed,cooldown):\n    if failures<threshold: return 'closed'\n    return 'half-open' if elapsed>=cooldown else 'open'",
    "tests": "assert breaker(3,3,1,5)=='open'\nassert breaker(3,3,5,5)=='half-open'\nassert breaker(0,3,0,5)=='closed'",
    "question": "Which principle applies to circuit breaker state?",
    "options": [
      "Stop repeatedly calling an unhealthy dependency; allow controlled recovery probes.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-timeout-budget-allocation",
    "track": "FastAPI",
    "level": 3,
    "title": "Timeout budget allocation",
    "concept": "Downstream calls must share the overall request deadline.",
    "example": "# Worked example\nbudget(10,3)==7",
    "task": "Return remaining nonnegative request time budget.",
    "starter": "def budget(total,elapsed):\n    pass",
    "hint": "Downstream calls must share the overall request deadline.",
    "solution": "def budget(total,elapsed):\n    return max(0,total-elapsed)",
    "tests": "assert budget(10,3)==7\nassert budget(2,3)==0",
    "question": "Which principle applies to timeout budget allocation?",
    "options": [
      "Ignore input constraints",
      "Downstream calls must share the overall request deadline.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-cache-aside-lookup",
    "track": "FastAPI",
    "level": 3,
    "title": "Cache aside lookup",
    "concept": "Distinguish a missing key from a cached falsey value.",
    "example": "# Worked example\ncached({'a':0},'a',lambda k:9)==0",
    "task": "Return a cached value or load and store it on a miss.",
    "starter": "def cached(cache,key,loader):\n    pass",
    "hint": "Distinguish a missing key from a cached falsey value.",
    "solution": "def cached(cache,key,loader):\n    if key not in cache: cache[key]=loader(key)\n    return cache[key]",
    "tests": "assert cached({'a':0},'a',lambda k:9)==0\nassert cached({},'a',lambda k:9)==9",
    "question": "Which principle applies to cache aside lookup?",
    "options": [
      "Distinguish a missing key from a cached falsey value.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-ttl-cache-expiration",
    "track": "FastAPI",
    "level": 3,
    "title": "TTL cache expiration",
    "concept": "Expiration bounds how long cached data can remain stale.",
    "example": "# Worked example\nttl_get({'a':(7,10)},'a',9)==7",
    "task": "Return a value only before its expiry timestamp.",
    "starter": "def ttl_get(cache,key,now):\n    pass",
    "hint": "Expiration bounds how long cached data can remain stale.",
    "solution": "def ttl_get(cache,key,now):\n    entry=cache.get(key)\n    return entry[0] if entry is not None and now<entry[1] else None",
    "tests": "assert ttl_get({'a':(7,10)},'a',9)==7\nassert ttl_get({'a':(7,10)},'a',10) is None",
    "question": "Which principle applies to ttl cache expiration?",
    "options": [
      "Ignore input constraints",
      "Expiration bounds how long cached data can remain stale.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-websocket-room-membership",
    "track": "FastAPI",
    "level": 3,
    "title": "WebSocket room membership",
    "concept": "Room membership is separate from connection transport and must be authorized.",
    "example": "# Worked example\njoin({},'r','u')=={'r':{'u'}}",
    "task": "Return a new membership mapping after joining a room.",
    "starter": "def join(rooms,room,user):\n    pass",
    "hint": "Room membership is separate from connection transport and must be authorized.",
    "solution": "def join(rooms,room,user):\n    out={k:set(v) for k,v in rooms.items()}\n    out.setdefault(room,set()).add(user)\n    return out",
    "tests": "assert join({},'r','u')=={'r':{'u'}}\nassert join({'r':{'u'}},'r','u')=={'r':{'u'}}",
    "question": "Which principle applies to websocket room membership?",
    "options": [
      "Room membership is separate from connection transport and must be authorized.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-server-sent-event-framing",
    "track": "FastAPI",
    "level": 3,
    "title": "Server sent event framing",
    "concept": "SSE uses one data field per line and a blank line to terminate the event.",
    "example": "# Worked example\nsse('hi')=='data: hi\\n\\n'",
    "task": "Encode multiline text into one SSE event.",
    "starter": "def sse(data):\n    pass",
    "hint": "SSE uses one data field per line and a blank line to terminate the event.",
    "solution": "def sse(data):\n    return ''.join('data: '+line+'\\n' for line in data.replace('\\r\\n','\\n').replace('\\r','\\n').split('\\n'))+'\\n'",
    "tests": "assert sse('hi')=='data: hi\\n\\n'\nassert sse('a\\nb')=='data: a\\ndata: b\\n\\n'",
    "question": "Which principle applies to server sent event framing?",
    "options": [
      "Ignore input constraints",
      "SSE uses one data field per line and a blank line to terminate the event.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-background-task-eligibility",
    "track": "FastAPI",
    "level": 3,
    "title": "Background task eligibility",
    "concept": "In-process background tasks can be lost when a worker restarts.",
    "example": "# Worked example\ntask_mode(True)=='durable-queue'",
    "task": "Choose durable queue for critical work, otherwise local background execution.",
    "starter": "def task_mode(critical):\n    pass",
    "hint": "In-process background tasks can be lost when a worker restarts.",
    "solution": "def task_mode(critical):\n    return 'durable-queue' if critical else 'background-task'",
    "tests": "assert task_mode(True)=='durable-queue'\nassert task_mode(False)=='background-task'",
    "question": "Which principle applies to background task eligibility?",
    "options": [
      "In-process background tasks can be lost when a worker restarts.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-secret-redaction",
    "track": "FastAPI",
    "level": 3,
    "title": "Secret redaction",
    "concept": "Avoid recording credentials; production redaction must also handle nested fields.",
    "example": "# Worked example\nredact({'Password':'x','id':1})=={'Password':'[REDACTED]','id':1}",
    "task": "Redact selected top-level log fields case-insensitively.",
    "starter": "def redact(data):\n    pass",
    "hint": "Avoid recording credentials; production redaction must also handle nested fields.",
    "solution": "def redact(data):\n    return {k:('[REDACTED]' if k.lower() in {'password','token','authorization','secret'} else v) for k,v in data.items()}",
    "tests": "assert redact({'Password':'x','id':1})=={'Password':'[REDACTED]','id':1}\nassert redact({})=={}",
    "question": "Which principle applies to secret redaction?",
    "options": [
      "Ignore input constraints",
      "Avoid recording credentials; production redaction must also handle nested fields.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-latency-percentile-calculation",
    "track": "FastAPI",
    "level": 3,
    "title": "Latency percentile calculation",
    "concept": "Tail latency exposes slow requests hidden by averages.",
    "example": "# Worked example\npercentile([1,2,3,4],50)==2",
    "task": "Compute nearest-rank percentile for nonempty values and 0<p<=100.",
    "starter": "def percentile(a,p):\n    pass",
    "hint": "Tail latency exposes slow requests hidden by averages.",
    "solution": "def percentile(a,p):\n    import math\n    return sorted(a)[math.ceil(len(a)*p/100)-1]",
    "tests": "assert percentile([1,2,3,4],50)==2\nassert percentile([1,2,3,4],95)==4",
    "question": "Which principle applies to latency percentile calculation?",
    "options": [
      "Tail latency exposes slow requests hidden by averages.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-http-error-rate-metrics",
    "track": "FastAPI",
    "level": 3,
    "title": "HTTP error rate metrics",
    "concept": "Track server errors separately from client errors.",
    "example": "# Worked example\nerror_rate([200,500,503,404])==0.5",
    "task": "Compute the fraction of responses with 5xx status.",
    "starter": "def error_rate(statuses):\n    pass",
    "hint": "Track server errors separately from client errors.",
    "solution": "def error_rate(statuses):\n    return sum(500<=s<600 for s in statuses)/len(statuses) if statuses else 0.0",
    "tests": "assert error_rate([200,500,503,404])==0.5\nassert error_rate([])==0",
    "question": "Which principle applies to http error rate metrics?",
    "options": [
      "Ignore input constraints",
      "Track server errors separately from client errors.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-configuration-precedence",
    "track": "FastAPI",
    "level": 3,
    "title": "Configuration precedence",
    "concept": "Explicit precedence makes deployments predictable.",
    "example": "# Worked example\nconfig({'port':80},{'port':81},{'port':82})=={'port':82}",
    "task": "Merge defaults, file settings and environment overrides.",
    "starter": "def config(defaults,file,env):\n    pass",
    "hint": "Explicit precedence makes deployments predictable.",
    "solution": "def config(defaults,file,env):\n    return defaults|file|env",
    "tests": "assert config({'port':80},{'port':81},{'port':82})=={'port':82}\nassert config({'x':1},{},{})=={'x':1}",
    "question": "Which principle applies to configuration precedence?",
    "options": [
      "Explicit precedence makes deployments predictable.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-api-version-path-parsing",
    "track": "FastAPI",
    "level": 3,
    "title": "API version path parsing",
    "concept": "Version contracts allow clients to migrate without immediate breaking changes.",
    "example": "# Worked example\napi_version('/api/v2/users')==2",
    "task": "Extract an integer version from /api/vN paths.",
    "starter": "def api_version(path):\n    pass",
    "hint": "Version contracts allow clients to migrate without immediate breaking changes.",
    "solution": "def api_version(path):\n    import re\n    m=re.match(r'^/api/v([1-9][0-9]*)(?:/|$)',path)\n    return int(m[1]) if m else None",
    "tests": "assert api_version('/api/v2/users')==2\nassert api_version('/api/v2x') is None",
    "question": "Which principle applies to api version path parsing?",
    "options": [
      "Ignore input constraints",
      "Version contracts allow clients to migrate without immediate breaking changes.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-lifespan-resource-cleanup",
    "track": "FastAPI",
    "level": 3,
    "title": "Lifespan resource cleanup",
    "concept": "FastAPI lifespan handlers use context management to pair setup with cleanup.",
    "example": "# Worked example\nuse_resource(__import__('contextlib').nullcontext(3),lambda x:x*2)==6",
    "task": "Use a context manager to acquire a resource, run a callback and release it.",
    "starter": "def use_resource(resource,callback):\n    pass",
    "hint": "FastAPI lifespan handlers use context management to pair setup with cleanup.",
    "solution": "def use_resource(resource,callback):\n    with resource as value:\n        return callback(value)",
    "tests": "assert use_resource(__import__('contextlib').nullcontext(3),lambda x:x*2)==6\nassert use_resource(__import__('contextlib').nullcontext('a'),str)=='a'",
    "question": "Which principle applies to lifespan resource cleanup?",
    "options": [
      "FastAPI lifespan handlers use context management to pair setup with cleanup.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-dependency-override-isolation",
    "track": "FastAPI",
    "level": 3,
    "title": "Dependency override isolation",
    "concept": "Test dependencies should be isolated and restored after tests.",
    "example": "# Worked example\noverride({'db':'prod'},'db','test')=={'db':'test'}",
    "task": "Return a copy of dependency mappings with one override.",
    "starter": "def override(mapping,dependency,replacement):\n    pass",
    "hint": "Test dependencies should be isolated and restored after tests.",
    "solution": "def override(mapping,dependency,replacement):\n    return mapping|{dependency:replacement}",
    "tests": "assert override({'db':'prod'},'db','test')=={'db':'test'}\nassert override({},'x',1)=={'x':1}",
    "question": "Which principle applies to dependency override isolation?",
    "options": [
      "Ignore input constraints",
      "Test dependencies should be isolated and restored after tests.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-train-test-split",
    "track": "AI/ML",
    "level": 3,
    "title": "Train test split",
    "concept": "Keep features and labels aligned; randomize or preserve chronology according to the task.",
    "example": "# Worked example\nsplit_data([1,2,3],[0,1,0],2)==([1,2],[3],[0,1],[0])",
    "task": "Split paired samples at an explicit training count.",
    "starter": "def split_data(x,y,n):\n    pass",
    "hint": "Keep features and labels aligned; randomize or preserve chronology according to the task.",
    "solution": "def split_data(x,y,n):\n    return x[:n],x[n:],y[:n],y[n:]",
    "tests": "assert split_data([1,2,3],[0,1,0],2)==([1,2],[3],[0,1],[0])\nassert split_data([],[],0)==([],[],[],[])",
    "question": "Which principle applies to train test split?",
    "options": [
      "Keep features and labels aligned; randomize or preserve chronology according to the task.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-training-only-standardization",
    "track": "AI/ML",
    "level": 3,
    "title": "Training only standardization",
    "concept": "Fit preprocessing only on training data to avoid leakage.",
    "example": "# Worked example\nstandardize([0,2],[1,3])==[0,2]",
    "task": "Standardize test values using training population mean and standard deviation; constant training uses scale one.",
    "starter": "def standardize(train,test):\n    pass",
    "hint": "Fit preprocessing only on training data to avoid leakage.",
    "solution": "def standardize(train,test):\n    import statistics\n    m=statistics.mean(train); s=statistics.pstdev(train) or 1\n    return [(x-m)/s for x in test]",
    "tests": "assert standardize([0,2],[1,3])==[0,2]\nassert standardize([2,2],[3])==[1]",
    "question": "Which principle applies to training only standardization?",
    "options": [
      "Ignore input constraints",
      "Fit preprocessing only on training data to avoid leakage.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-min-max-feature-scaling",
    "track": "AI/ML",
    "level": 3,
    "title": "Min max feature scaling",
    "concept": "Test values may fall outside the training range.",
    "example": "# Worked example\nscale([0,10],[5,20])==[0.5,2]",
    "task": "Scale test values using training minimum and maximum; use denominator one for constants.",
    "starter": "def scale(train,test):\n    pass",
    "hint": "Test values may fall outside the training range.",
    "solution": "def scale(train,test):\n    lo=min(train); span=max(train)-lo or 1\n    return [(x-lo)/span for x in test]",
    "tests": "assert scale([0,10],[5,20])==[0.5,2]\nassert scale([2,2],[2])==[0]",
    "question": "Which principle applies to min max feature scaling?",
    "options": [
      "Test values may fall outside the training range.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-missing-value-imputation",
    "track": "AI/ML",
    "level": 3,
    "title": "Missing value imputation",
    "concept": "Learn imputation statistics from observed training values only.",
    "example": "# Worked example\nimpute([1,None,3],[None,5])==[2,5]",
    "task": "Replace None with the training median.",
    "starter": "def impute(train,test):\n    pass",
    "hint": "Learn imputation statistics from observed training values only.",
    "solution": "def impute(train,test):\n    import statistics\n    m=statistics.median(x for x in train if x is not None)\n    return [m if x is None else x for x in test]",
    "tests": "assert impute([1,None,3],[None,5])==[2,5]\nassert impute([4],[0])==[0]",
    "question": "Which principle applies to missing value imputation?",
    "options": [
      "Ignore input constraints",
      "Learn imputation statistics from observed training values only.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-one-hot-feature-encoding",
    "track": "AI/ML",
    "level": 3,
    "title": "One hot feature encoding",
    "concept": "A fixed training vocabulary preserves feature column order.",
    "example": "# Worked example\nonehot(['a','z'],['a','b'])==[[1,0],[0,0]]",
    "task": "Encode categories using a fixed vocabulary, unknown values all zero.",
    "starter": "def onehot(values,vocab):\n    pass",
    "hint": "A fixed training vocabulary preserves feature column order.",
    "solution": "def onehot(values,vocab):\n    return [[int(x==v) for v in vocab] for x in values]",
    "tests": "assert onehot(['a','z'],['a','b'])==[[1,0],[0,0]]\nassert onehot([],['a'])==[]",
    "question": "Which principle applies to one hot feature encoding?",
    "options": [
      "A fixed training vocabulary preserves feature column order.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-confusion-matrix-counts",
    "track": "AI/ML",
    "level": 3,
    "title": "Confusion matrix counts",
    "concept": "The confusion matrix separates error types rather than hiding them in accuracy.",
    "example": "# Worked example\nconfusion([0,0,1,1],[0,1,0,1])==(1,1,1,1)",
    "task": "Return binary TN, FP, FN, TP counts for equal-length labels.",
    "starter": "def confusion(y,p):\n    pass",
    "hint": "The confusion matrix separates error types rather than hiding them in accuracy.",
    "solution": "def confusion(y,p):\n    return tuple(sum(a==u and b==v for a,b in zip(y,p)) for u,v in [(0,0),(0,1),(1,0),(1,1)])",
    "tests": "assert confusion([0,0,1,1],[0,1,0,1])==(1,1,1,1)\nassert confusion([],[])==(0,0,0,0)",
    "question": "Which principle applies to confusion matrix counts?",
    "options": [
      "Ignore input constraints",
      "The confusion matrix separates error types rather than hiding them in accuracy.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-f1-score",
    "track": "AI/ML",
    "level": 3,
    "title": "F1 score",
    "concept": "F1 penalizes imbalance between precision and recall.",
    "example": "# Worked example\nf1(1,1)==1",
    "task": "Calculate harmonic mean of precision and recall with zero handling.",
    "starter": "def f1(p,r):\n    pass",
    "hint": "F1 penalizes imbalance between precision and recall.",
    "solution": "def f1(p,r):\n    return 2*p*r/(p+r) if p+r else 0.0",
    "tests": "assert f1(1,1)==1\nassert f1(0,0)==0\nassert abs(f1(0.5,1)-2/3)<1e-9",
    "question": "Which principle applies to f1 score?",
    "options": [
      "F1 penalizes imbalance between precision and recall.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-root-mean-squared-error",
    "track": "AI/ML",
    "level": 3,
    "title": "Root mean squared error",
    "concept": "Squaring errors gives larger residuals greater influence.",
    "example": "# Worked example\nrmse([1,2],[1,2])==0",
    "task": "Compute RMSE for equal nonempty vectors.",
    "starter": "def rmse(y,p):\n    pass",
    "hint": "Squaring errors gives larger residuals greater influence.",
    "solution": "def rmse(y,p):\n    return (sum((a-b)**2 for a,b in zip(y,p))/len(y))**0.5",
    "tests": "assert rmse([1,2],[1,2])==0\nassert rmse([1,3],[3,1])==2",
    "question": "Which principle applies to root mean squared error?",
    "options": [
      "Ignore input constraints",
      "Squaring errors gives larger residuals greater influence.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-coefficient-of-determination",
    "track": "AI/ML",
    "level": 3,
    "title": "Coefficient of determination",
    "concept": "R squared compares residual error against predicting the target mean.",
    "example": "# Worked example\nr2([1,3],[1,3])==1",
    "task": "Compute R squared for nonconstant targets.",
    "starter": "def r2(y,p):\n    pass",
    "hint": "R squared compares residual error against predicting the target mean.",
    "solution": "def r2(y,p):\n    m=sum(y)/len(y)\n    return 1-sum((a-b)**2 for a,b in zip(y,p))/sum((a-m)**2 for a in y)",
    "tests": "assert r2([1,3],[1,3])==1\nassert r2([1,3],[2,2])==0\nassert r2([1,3],[3,1])==-3",
    "question": "Which principle applies to coefficient of determination?",
    "options": [
      "R squared compares residual error against predicting the target mean.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-linear-regression-prediction",
    "track": "AI/ML",
    "level": 3,
    "title": "Linear regression prediction",
    "concept": "A linear model maps features to a weighted sum plus bias.",
    "example": "# Worked example\npredict([0,2],3,1)==[1,7]",
    "task": "Predict using a weight and intercept.",
    "starter": "def predict(xs,w,b):\n    pass",
    "hint": "A linear model maps features to a weighted sum plus bias.",
    "solution": "def predict(xs,w,b):\n    return [w*x+b for x in xs]",
    "tests": "assert predict([0,2],3,1)==[1,7]\nassert predict([],2,1)==[]",
    "question": "Which principle applies to linear regression prediction?",
    "options": [
      "Ignore input constraints",
      "A linear model maps features to a weighted sum plus bias.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-gradient-descent-regression-step",
    "track": "AI/ML",
    "level": 3,
    "title": "Gradient descent regression step",
    "concept": "Update both parameters opposite the loss gradient.",
    "example": "# Worked example\ngradient([1],[2],0,0,0.1)==(0.4,0.4)",
    "task": "Perform one batch gradient step for scalar linear regression with MSE.",
    "starter": "def gradient(xs,ys,w,b,lr):\n    pass",
    "hint": "Update both parameters opposite the loss gradient.",
    "solution": "def gradient(xs,ys,w,b,lr):\n    errors=[w*x+b-y for x,y in zip(xs,ys)]\n    n=len(xs)\n    return w-lr*2*sum(e*x for e,x in zip(errors,xs))/n,b-lr*2*sum(errors)/n",
    "tests": "assert gradient([1],[2],0,0,0.1)==(0.4,0.4)\nassert gradient([1],[2],2,0,0.1)==(2,0)",
    "question": "Which principle applies to gradient descent regression step?",
    "options": [
      "Update both parameters opposite the loss gradient.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-stable-sigmoid-activation",
    "track": "AI/ML",
    "level": 3,
    "title": "Stable sigmoid activation",
    "concept": "Use algebraically equivalent branches to prevent exponential overflow.",
    "example": "# Worked example\nsigmoid(0)==0.5",
    "task": "Compute sigmoid without overflow for large magnitude input.",
    "starter": "def sigmoid(x):\n    pass",
    "hint": "Use algebraically equivalent branches to prevent exponential overflow.",
    "solution": "def sigmoid(x):\n    import math\n    if x>=0: return 1/(1+math.exp(-x))\n    e=math.exp(x)\n    return e/(1+e)",
    "tests": "assert sigmoid(0)==0.5\nassert sigmoid(1000)==1\nassert sigmoid(-1000)==0",
    "question": "Which principle applies to stable sigmoid activation?",
    "options": [
      "Ignore input constraints",
      "Use algebraically equivalent branches to prevent exponential overflow.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-stable-softmax-probabilities",
    "track": "AI/ML",
    "level": 3,
    "title": "Stable softmax probabilities",
    "concept": "Subtracting the maximum preserves ratios while avoiding overflow.",
    "example": "# Worked example\nsoftmax([1000,1000])==[0.5,0.5]",
    "task": "Normalize nonempty logits into probabilities using max subtraction.",
    "starter": "def softmax(a):\n    pass",
    "hint": "Subtracting the maximum preserves ratios while avoiding overflow.",
    "solution": "def softmax(a):\n    import math\n    m=max(a); e=[math.exp(x-m) for x in a]; s=sum(e)\n    return [x/s for x in e]",
    "tests": "assert softmax([1000,1000])==[0.5,0.5]\nassert softmax([7])==[1]\nassert abs(sum(softmax([1,2,3]))-1)<1e-9",
    "question": "Which principle applies to stable softmax probabilities?",
    "options": [
      "Subtracting the maximum preserves ratios while avoiding overflow.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-nearest-neighbor-classification",
    "track": "AI/ML",
    "level": 3,
    "title": "Nearest neighbor classification",
    "concept": "KNN relies on distance and local voting; feature scale affects distance.",
    "example": "# Worked example\nknn([(0,'a'),(5,'b'),(6,'b')],4,3)=='b'",
    "task": "Predict a label using k nearest scalar samples; ties follow first encountered label.",
    "starter": "def knn(samples,x,k):\n    pass",
    "hint": "KNN relies on distance and local voting; feature scale affects distance.",
    "solution": "def knn(samples,x,k):\n    from collections import Counter\n    near=sorted(samples,key=lambda s:abs(s[0]-x))[:k]\n    return Counter(y for _,y in near).most_common(1)[0][0]",
    "tests": "assert knn([(0,'a'),(5,'b'),(6,'b')],4,3)=='b'\nassert knn([(0,'a'),(5,'b')],1,1)=='a'",
    "question": "Which principle applies to nearest neighbor classification?",
    "options": [
      "Ignore input constraints",
      "KNN relies on distance and local voting; feature scale affects distance.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-k-means-assignment",
    "track": "AI/ML",
    "level": 3,
    "title": "K means assignment",
    "concept": "K-means alternates assignment and centroid updates.",
    "example": "# Worked example\nassign([0,9,5],[0,10])==[0,1,0]",
    "task": "Assign scalar samples to nearest centroid index; ties choose lowest index.",
    "starter": "def assign(xs,centers):\n    pass",
    "hint": "K-means alternates assignment and centroid updates.",
    "solution": "def assign(xs,centers):\n    return [min(range(len(centers)),key=lambda i:abs(x-centers[i])) for x in xs]",
    "tests": "assert assign([0,9,5],[0,10])==[0,1,0]\nassert assign([],[1])==[]",
    "question": "Which principle applies to k means assignment?",
    "options": [
      "K-means alternates assignment and centroid updates.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-gini-impurity",
    "track": "AI/ML",
    "level": 3,
    "title": "Gini impurity",
    "concept": "Decision trees seek splits that reduce weighted class impurity.",
    "example": "# Worked example\ngini([1,1])==0",
    "task": "Compute class impurity from nonempty labels.",
    "starter": "def gini(labels):\n    pass",
    "hint": "Decision trees seek splits that reduce weighted class impurity.",
    "solution": "def gini(labels):\n    from collections import Counter\n    n=len(labels)\n    return 1-sum((v/n)**2 for v in Counter(labels).values())",
    "tests": "assert gini([1,1])==0\nassert gini([0,1])==0.5",
    "question": "Which principle applies to gini impurity?",
    "options": [
      "Ignore input constraints",
      "Decision trees seek splits that reduce weighted class impurity.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  }
];
export const batchFourGuides = {
  "HTTP cache directives": {
    "why": "Private caches may store user-specific responses; shared caches must not.",
    "how": "Private caches may store user-specific responses; shared caches must not.",
    "steps": [
      "Build a private cache directive for a nonnegative TTL.",
      "return f'private, max-age={ttl}'",
      "Trace the example and run the boundary tests."
    ]
  },
  "Conditional response status": {
    "why": "A matching validator permits a response without retransmitting the body.",
    "how": "A matching validator permits a response without retransmitting the body.",
    "steps": [
      "Choose 304 for a matching strong ETag on a GET request.",
      "return 304 if current==received else 200",
      "Trace the example and run the boundary tests."
    ]
  },
  "HTTP range parsing": {
    "why": "Partial content uses inclusive offsets; this exercise supports explicit start ranges only.",
    "how": "Partial content uses inclusive offsets; this exercise supports explicit start ranges only.",
    "steps": [
      "Parse a single explicit inclusive byte range within a nonempty resource; return None for invalid input.",
      "import re",
      "m=re.fullmatch(r'bytes=(\\d+)-(\\d*)',header)",
      "if not m: return None",
      "start=int(m[1]); end=int(m[2]) if m[2] else size-1",
      "return (start,min(end,size-1)) if start<size and end>=start else None",
      "Trace the example and run the boundary tests."
    ]
  },
  "Upload size limits": {
    "why": "Enforce limits during streaming rather than trusting Content-Length.",
    "how": "Enforce limits during streaming rather than trusting Content-Length.",
    "steps": [
      "Check cumulative streamed chunk sizes against a byte limit.",
      "total=0",
      "for chunk in chunks:",
      "total+=len(chunk)",
      "if total>limit: return False",
      "return True",
      "Trace the example and run the boundary tests."
    ]
  },
  "Safe upload names": {
    "why": "Use server-generated storage keys and independently validate file contents in production.",
    "how": "Use server-generated storage keys and independently validate file contents in production.",
    "steps": [
      "Accept only simple ASCII filenames with a permitted extension.",
      "import re",
      "return bool(re.fullmatch(r'[A-Za-z0-9_-]+\\.(png|jpg|pdf)',name))",
      "Trace the example and run the boundary tests."
    ]
  },
  "Password hashing and salt": {
    "why": "Password storage needs a slow salted KDF; use a vetted password hashing library in production.",
    "how": "Password storage needs a slow salted KDF; use a vetted password hashing library in production.",
    "steps": [
      "Derive a 32-byte PBKDF2 hash using supplied salt and 600000 iterations.",
      "import hashlib",
      "return hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Token expiry checks": {
    "why": "JWT time claims are not a substitute for signature, issuer and audience validation.",
    "how": "JWT time claims are not a substitute for signature, issuer and audience validation.",
    "steps": [
      "Check expiry and not-before claims at a supplied timestamp after signature verification.",
      "return claims.get('nbf',0)<=now<claims.get('exp',0)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Scope authorization": {
    "why": "Scopes express capabilities rather than user identity.",
    "how": "Scopes express capabilities rather than user identity.",
    "steps": [
      "Check that every required scope is granted.",
      "return set(required)<=set(granted)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Role permission mapping": {
    "why": "Resolve roles into permissions and deny unknown roles by default.",
    "how": "Resolve roles into permissions and deny unknown roles by default.",
    "steps": [
      "Combine permissions from known roles.",
      "return set().union(*(mapping.get(r,[]) for r in roles))",
      "Trace the example and run the boundary tests."
    ]
  },
  "Tenant isolation": {
    "why": "Tenant restrictions belong in every relevant database query.",
    "how": "Tenant restrictions belong in every relevant database query.",
    "steps": [
      "Filter records by the authenticated tenant ID.",
      "return [r for r in rows if r['tenant_id']==tenant]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Mass assignment prevention": {
    "why": "Never blindly copy arbitrary request fields onto a database model.",
    "how": "Never blindly copy arbitrary request fields onto a database model.",
    "steps": [
      "Allowlist writable fields from an incoming payload.",
      "return {k:v for k,v in payload.items() if k in fields}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Parameterized SQL queries": {
    "why": "Bind data separately from SQL syntax; placeholder style depends on the driver.",
    "how": "Bind data separately from SQL syntax; placeholder style depends on the driver.",
    "steps": [
      "Return a SQLite query and bound parameters for a user lookup.",
      "return ('SELECT id FROM users WHERE email = ?', (email,))",
      "Trace the example and run the boundary tests."
    ]
  },
  "Unique constraint conflicts": {
    "why": "A database unique constraint is required to prevent concurrent duplicate inserts.",
    "how": "A database unique constraint is required to prevent concurrent duplicate inserts.",
    "steps": [
      "Simulate unique email insertion without mutating the input set.",
      "if email in existing: return 409,existing.copy()",
      "return 201,existing|{email}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Optimistic version checks": {
    "why": "Use an atomic conditional UPDATE in production to avoid lost writes.",
    "how": "Use an atomic conditional UPDATE in production to avoid lost writes.",
    "steps": [
      "Apply an update only when the expected record version matches.",
      "if record['version']!=expected: return 409,record.copy()",
      "return 200,{'value':value,'version':expected+1}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Soft deletion filtering": {
    "why": "Soft-deleted rows remain stored but should be excluded from ordinary reads.",
    "how": "Soft-deleted rows remain stored but should be excluded from ordinary reads.",
    "steps": [
      "Return records whose deletion timestamp is None.",
      "return [r for r in rows if r.get('deleted_at') is None]",
      "Trace the example and run the boundary tests."
    ]
  },
  "N plus one query planning": {
    "why": "Batch related data instead of querying once for every parent.",
    "how": "Batch related data instead of querying once for every parent.",
    "steps": [
      "Group child records by parent ID in one pass.",
      "out={}",
      "for r in rows: out.setdefault(r['parent_id'],[]).append(r)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Transactional balance transfer": {
    "why": "Both balance changes must commit atomically in a real database transaction.",
    "how": "Both balance changes must commit atomically in a real database transaction.",
    "steps": [
      "Simulate a positive transfer between distinct accounts without partial mutation.",
      "out=balances.copy()",
      "if a==b or amount<=0 or a not in out or b not in out or out[a]<amount: return out",
      "out[a]-=amount",
      "out[b]+=amount",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Outbox event construction": {
    "why": "Persist the business update and outbox event in the same transaction.",
    "how": "Persist the business update and outbox event in the same transaction.",
    "steps": [
      "Construct a pending outbox event from an ID and payload.",
      "return {'id':event_id,'payload':payload.copy(),'status':'pending','attempts':0}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Dead letter decisions": {
    "why": "Bound retries and retain permanently failed messages for investigation.",
    "how": "Bound retries and retain permanently failed messages for investigation.",
    "steps": [
      "Choose retry or dead-letter after a failed delivery.",
      "return 'dead-letter' if attempts>=max_attempts else 'retry'",
      "Trace the example and run the boundary tests."
    ]
  },
  "Event deduplication": {
    "why": "At-least-once delivery requires idempotent consumers and durable deduplication.",
    "how": "At-least-once delivery requires idempotent consumers and durable deduplication.",
    "steps": [
      "Keep only the first occurrence of each event ID.",
      "seen=set(); out=[]",
      "for e in events:",
      "if e['id'] not in seen: seen.add(e['id']); out.append(e)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Circuit breaker state": {
    "why": "Stop repeatedly calling an unhealthy dependency; allow controlled recovery probes.",
    "how": "Stop repeatedly calling an unhealthy dependency; allow controlled recovery probes.",
    "steps": [
      "Choose open, half-open or closed from failures and elapsed cooldown.",
      "if failures<threshold: return 'closed'",
      "return 'half-open' if elapsed>=cooldown else 'open'",
      "Trace the example and run the boundary tests."
    ]
  },
  "Timeout budget allocation": {
    "why": "Downstream calls must share the overall request deadline.",
    "how": "Downstream calls must share the overall request deadline.",
    "steps": [
      "Return remaining nonnegative request time budget.",
      "return max(0,total-elapsed)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Cache aside lookup": {
    "why": "Distinguish a missing key from a cached falsey value.",
    "how": "Distinguish a missing key from a cached falsey value.",
    "steps": [
      "Return a cached value or load and store it on a miss.",
      "if key not in cache: cache[key]=loader(key)",
      "return cache[key]",
      "Trace the example and run the boundary tests."
    ]
  },
  "TTL cache expiration": {
    "why": "Expiration bounds how long cached data can remain stale.",
    "how": "Expiration bounds how long cached data can remain stale.",
    "steps": [
      "Return a value only before its expiry timestamp.",
      "entry=cache.get(key)",
      "return entry[0] if entry is not None and now<entry[1] else None",
      "Trace the example and run the boundary tests."
    ]
  },
  "WebSocket room membership": {
    "why": "Room membership is separate from connection transport and must be authorized.",
    "how": "Room membership is separate from connection transport and must be authorized.",
    "steps": [
      "Return a new membership mapping after joining a room.",
      "out={k:set(v) for k,v in rooms.items()}",
      "out.setdefault(room,set()).add(user)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Server sent event framing": {
    "why": "SSE uses one data field per line and a blank line to terminate the event.",
    "how": "SSE uses one data field per line and a blank line to terminate the event.",
    "steps": [
      "Encode multiline text into one SSE event.",
      "return ''.join('data: '+line+'\\n' for line in data.replace('\\r\\n','\\n').replace('\\r','\\n').split('\\n'))+'\\n'",
      "Trace the example and run the boundary tests."
    ]
  },
  "Background task eligibility": {
    "why": "In-process background tasks can be lost when a worker restarts.",
    "how": "In-process background tasks can be lost when a worker restarts.",
    "steps": [
      "Choose durable queue for critical work, otherwise local background execution.",
      "return 'durable-queue' if critical else 'background-task'",
      "Trace the example and run the boundary tests."
    ]
  },
  "Secret redaction": {
    "why": "Avoid recording credentials; production redaction must also handle nested fields.",
    "how": "Avoid recording credentials; production redaction must also handle nested fields.",
    "steps": [
      "Redact selected top-level log fields case-insensitively.",
      "return {k:('[REDACTED]' if k.lower() in {'password','token','authorization','secret'} else v) for k,v in data.items()}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Latency percentile calculation": {
    "why": "Tail latency exposes slow requests hidden by averages.",
    "how": "Tail latency exposes slow requests hidden by averages.",
    "steps": [
      "Compute nearest-rank percentile for nonempty values and 0<p<=100.",
      "import math",
      "return sorted(a)[math.ceil(len(a)*p/100)-1]",
      "Trace the example and run the boundary tests."
    ]
  },
  "HTTP error rate metrics": {
    "why": "Track server errors separately from client errors.",
    "how": "Track server errors separately from client errors.",
    "steps": [
      "Compute the fraction of responses with 5xx status.",
      "return sum(500<=s<600 for s in statuses)/len(statuses) if statuses else 0.0",
      "Trace the example and run the boundary tests."
    ]
  },
  "Configuration precedence": {
    "why": "Explicit precedence makes deployments predictable.",
    "how": "Explicit precedence makes deployments predictable.",
    "steps": [
      "Merge defaults, file settings and environment overrides.",
      "return defaults|file|env",
      "Trace the example and run the boundary tests."
    ]
  },
  "API version path parsing": {
    "why": "Version contracts allow clients to migrate without immediate breaking changes.",
    "how": "Version contracts allow clients to migrate without immediate breaking changes.",
    "steps": [
      "Extract an integer version from /api/vN paths.",
      "import re",
      "m=re.match(r'^/api/v([1-9][0-9]*)(?:/|$)',path)",
      "return int(m[1]) if m else None",
      "Trace the example and run the boundary tests."
    ]
  },
  "Lifespan resource cleanup": {
    "why": "FastAPI lifespan handlers use context management to pair setup with cleanup.",
    "how": "FastAPI lifespan handlers use context management to pair setup with cleanup.",
    "steps": [
      "Use a context manager to acquire a resource, run a callback and release it.",
      "with resource as value:",
      "return callback(value)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Dependency override isolation": {
    "why": "Test dependencies should be isolated and restored after tests.",
    "how": "Test dependencies should be isolated and restored after tests.",
    "steps": [
      "Return a copy of dependency mappings with one override.",
      "return mapping|{dependency:replacement}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Train test split": {
    "why": "Keep features and labels aligned; randomize or preserve chronology according to the task.",
    "how": "Keep features and labels aligned; randomize or preserve chronology according to the task.",
    "steps": [
      "Split paired samples at an explicit training count.",
      "return x[:n],x[n:],y[:n],y[n:]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Training only standardization": {
    "why": "Fit preprocessing only on training data to avoid leakage.",
    "how": "Fit preprocessing only on training data to avoid leakage.",
    "steps": [
      "Standardize test values using training population mean and standard deviation; constant training uses scale one.",
      "import statistics",
      "m=statistics.mean(train); s=statistics.pstdev(train) or 1",
      "return [(x-m)/s for x in test]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Min max feature scaling": {
    "why": "Test values may fall outside the training range.",
    "how": "Test values may fall outside the training range.",
    "steps": [
      "Scale test values using training minimum and maximum; use denominator one for constants.",
      "lo=min(train); span=max(train)-lo or 1",
      "return [(x-lo)/span for x in test]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Missing value imputation": {
    "why": "Learn imputation statistics from observed training values only.",
    "how": "Learn imputation statistics from observed training values only.",
    "steps": [
      "Replace None with the training median.",
      "import statistics",
      "m=statistics.median(x for x in train if x is not None)",
      "return [m if x is None else x for x in test]",
      "Trace the example and run the boundary tests."
    ]
  },
  "One hot feature encoding": {
    "why": "A fixed training vocabulary preserves feature column order.",
    "how": "A fixed training vocabulary preserves feature column order.",
    "steps": [
      "Encode categories using a fixed vocabulary, unknown values all zero.",
      "return [[int(x==v) for v in vocab] for x in values]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Confusion matrix counts": {
    "why": "The confusion matrix separates error types rather than hiding them in accuracy.",
    "how": "The confusion matrix separates error types rather than hiding them in accuracy.",
    "steps": [
      "Return binary TN, FP, FN, TP counts for equal-length labels.",
      "return tuple(sum(a==u and b==v for a,b in zip(y,p)) for u,v in [(0,0),(0,1),(1,0),(1,1)])",
      "Trace the example and run the boundary tests."
    ]
  },
  "F1 score": {
    "why": "F1 penalizes imbalance between precision and recall.",
    "how": "F1 penalizes imbalance between precision and recall.",
    "steps": [
      "Calculate harmonic mean of precision and recall with zero handling.",
      "return 2*p*r/(p+r) if p+r else 0.0",
      "Trace the example and run the boundary tests."
    ]
  },
  "Root mean squared error": {
    "why": "Squaring errors gives larger residuals greater influence.",
    "how": "Squaring errors gives larger residuals greater influence.",
    "steps": [
      "Compute RMSE for equal nonempty vectors.",
      "return (sum((a-b)**2 for a,b in zip(y,p))/len(y))**0.5",
      "Trace the example and run the boundary tests."
    ]
  },
  "Coefficient of determination": {
    "why": "R squared compares residual error against predicting the target mean.",
    "how": "R squared compares residual error against predicting the target mean.",
    "steps": [
      "Compute R squared for nonconstant targets.",
      "m=sum(y)/len(y)",
      "return 1-sum((a-b)**2 for a,b in zip(y,p))/sum((a-m)**2 for a in y)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Linear regression prediction": {
    "why": "A linear model maps features to a weighted sum plus bias.",
    "how": "A linear model maps features to a weighted sum plus bias.",
    "steps": [
      "Predict using a weight and intercept.",
      "return [w*x+b for x in xs]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Gradient descent regression step": {
    "why": "Update both parameters opposite the loss gradient.",
    "how": "Update both parameters opposite the loss gradient.",
    "steps": [
      "Perform one batch gradient step for scalar linear regression with MSE.",
      "errors=[w*x+b-y for x,y in zip(xs,ys)]",
      "n=len(xs)",
      "return w-lr*2*sum(e*x for e,x in zip(errors,xs))/n,b-lr*2*sum(errors)/n",
      "Trace the example and run the boundary tests."
    ]
  },
  "Stable sigmoid activation": {
    "why": "Use algebraically equivalent branches to prevent exponential overflow.",
    "how": "Use algebraically equivalent branches to prevent exponential overflow.",
    "steps": [
      "Compute sigmoid without overflow for large magnitude input.",
      "import math",
      "if x>=0: return 1/(1+math.exp(-x))",
      "e=math.exp(x)",
      "return e/(1+e)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Stable softmax probabilities": {
    "why": "Subtracting the maximum preserves ratios while avoiding overflow.",
    "how": "Subtracting the maximum preserves ratios while avoiding overflow.",
    "steps": [
      "Normalize nonempty logits into probabilities using max subtraction.",
      "import math",
      "m=max(a); e=[math.exp(x-m) for x in a]; s=sum(e)",
      "return [x/s for x in e]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Nearest neighbor classification": {
    "why": "KNN relies on distance and local voting; feature scale affects distance.",
    "how": "KNN relies on distance and local voting; feature scale affects distance.",
    "steps": [
      "Predict a label using k nearest scalar samples; ties follow first encountered label.",
      "from collections import Counter",
      "near=sorted(samples,key=lambda s:abs(s[0]-x))[:k]",
      "return Counter(y for _,y in near).most_common(1)[0][0]",
      "Trace the example and run the boundary tests."
    ]
  },
  "K means assignment": {
    "why": "K-means alternates assignment and centroid updates.",
    "how": "K-means alternates assignment and centroid updates.",
    "steps": [
      "Assign scalar samples to nearest centroid index; ties choose lowest index.",
      "return [min(range(len(centers)),key=lambda i:abs(x-centers[i])) for x in xs]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Gini impurity": {
    "why": "Decision trees seek splits that reduce weighted class impurity.",
    "how": "Decision trees seek splits that reduce weighted class impurity.",
    "steps": [
      "Compute class impurity from nonempty labels.",
      "from collections import Counter",
      "n=len(labels)",
      "return 1-sum((v/n)**2 for v in Counter(labels).values())",
      "Trace the example and run the boundary tests."
    ]
  }
};
