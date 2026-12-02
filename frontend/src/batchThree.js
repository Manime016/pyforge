export const batchThree = [
  {
    "id": "Python-integer-population-count",
    "track": "Python",
    "level": 2,
    "title": "Integer population count",
    "concept": "Each binary digit equal to one contributes to the population count.",
    "example": "bits(7)==3",
    "task": "Count set bits in a nonnegative integer.",
    "starter": "def bits(n):\n    pass",
    "hint": "Each binary digit equal to one contributes to the population count.",
    "solution": "def bits(n):\n    return n.bit_count()",
    "tests": "assert bits(7)==3\nassert bits(0)==0\nassert bits(8)==1",
    "question": "Which principle applies to integer population count?",
    "options": [
      "Each binary digit equal to one contributes to the population count.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-unicode-normalization",
    "track": "Python",
    "level": 2,
    "title": "Unicode normalization",
    "concept": "Canonical normalization combines equivalent Unicode sequences.",
    "example": "normalize('e\\u0301')=='é'",
    "task": "Normalize text to NFC.",
    "starter": "def normalize(s):\n    pass",
    "hint": "Canonical normalization combines equivalent Unicode sequences.",
    "solution": "def normalize(s):\n    import unicodedata\n    return unicodedata.normalize('NFC',s)",
    "tests": "assert normalize('e\\u0301')=='é'\nassert normalize('abc')=='abc'\nassert normalize('')==''",
    "question": "Which principle applies to unicode normalization?",
    "options": [
      "Ignore input constraints",
      "Canonical normalization combines equivalent Unicode sequences.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-url-query-construction",
    "track": "Python",
    "level": 2,
    "title": "URL query construction",
    "concept": "Percent encoding protects reserved delimiters.",
    "example": "query({'q':'a b'})=='q=a+b'",
    "task": "Encode a dictionary as a URL query string.",
    "starter": "def query(d):\n    pass",
    "hint": "Percent encoding protects reserved delimiters.",
    "solution": "def query(d):\n    from urllib.parse import urlencode\n    return urlencode(d)",
    "tests": "assert query({'q':'a b'})=='q=a+b'\nassert query({})==''\nassert query({'x':'&'})=='x=%26'",
    "question": "Which principle applies to url query construction?",
    "options": [
      "Percent encoding protects reserved delimiters.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-safe-literal-parsing",
    "track": "Python",
    "level": 2,
    "title": "Safe literal parsing",
    "concept": "literal_eval accepts literal syntax rather than arbitrary expressions; limit untrusted input size.",
    "example": "literal('[1,2]')==[1,2]",
    "task": "Parse a Python literal without executing arbitrary code.",
    "starter": "def literal(s):\n    pass",
    "hint": "literal_eval accepts literal syntax rather than arbitrary expressions; limit untrusted input size.",
    "solution": "def literal(s):\n    import ast\n    return ast.literal_eval(s)",
    "tests": "assert literal('[1,2]')==[1,2]\nassert literal('None') is None\nassert literal('42')==42",
    "question": "Which principle applies to safe literal parsing?",
    "options": [
      "Ignore input constraints",
      "literal_eval accepts literal syntax rather than arbitrary expressions; limit untrusted input size.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-heap-merging-streams",
    "track": "Python",
    "level": 2,
    "title": "Heap merging streams",
    "concept": "A heap tracks the smallest available head from each stream.",
    "example": "list(merge_streams([[1,4],[2,3]]))==[1,2,3,4]",
    "task": "Merge sorted finite streams lazily.",
    "starter": "def merge_streams(a):\n    pass",
    "hint": "A heap tracks the smallest available head from each stream.",
    "solution": "def merge_streams(a):\n    import heapq\n    return heapq.merge(*a)",
    "tests": "assert list(merge_streams([[1,4],[2,3]]))==[1,2,3,4]\nassert list(merge_streams([]))==[]\nassert list(merge_streams([[2]]))==[2]",
    "question": "Which principle applies to heap merging streams?",
    "options": [
      "A heap tracks the smallest available head from each stream.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-statistics-median",
    "track": "Python",
    "level": 2,
    "title": "Statistics median",
    "concept": "The median is the middle ordered value or mean of the two middle values.",
    "example": "median([3,1,2])==2",
    "task": "Find the median of nonempty numeric input.",
    "starter": "def median(a):\n    pass",
    "hint": "The median is the middle ordered value or mean of the two middle values.",
    "solution": "def median(a):\n    import statistics\n    return statistics.median(a)",
    "tests": "assert median([3,1,2])==2\nassert median([1,4])==2.5\nassert median([7])==7",
    "question": "Which principle applies to statistics median?",
    "options": [
      "Ignore input constraints",
      "The median is the middle ordered value or mean of the two middle values.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-immutable-mapping-views",
    "track": "Python",
    "level": 2,
    "title": "Immutable mapping views",
    "concept": "A mapping proxy blocks assignment through the view but reflects underlying changes.",
    "example": "readonly({'a':1})['a']==1",
    "task": "Return a read-only live view of a dictionary.",
    "starter": "def readonly(d):\n    pass",
    "hint": "A mapping proxy blocks assignment through the view but reflects underlying changes.",
    "solution": "def readonly(d):\n    from types import MappingProxyType\n    return MappingProxyType(d)",
    "tests": "assert readonly({'a':1})['a']==1\nassert len(readonly({}))==0\nassert readonly({'x':2})=={'x':2}",
    "question": "Which principle applies to immutable mapping views?",
    "options": [
      "A mapping proxy blocks assignment through the view but reflects underlying changes.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-function-signature-inspection",
    "track": "Python",
    "level": 2,
    "title": "Function signature inspection",
    "concept": "inspect.signature exposes callable parameter metadata.",
    "example": "parameters(lambda a,b:0)==['a','b']",
    "task": "Return parameter names in declaration order.",
    "starter": "def parameters(fn):\n    pass",
    "hint": "inspect.signature exposes callable parameter metadata.",
    "solution": "def parameters(fn):\n    import inspect\n    return list(inspect.signature(fn).parameters)",
    "tests": "assert parameters(lambda a,b:0)==['a','b']\nassert parameters(lambda:0)==[]\nassert parameters(lambda *args:0)==['args']",
    "question": "Which principle applies to function signature inspection?",
    "options": [
      "Ignore input constraints",
      "inspect.signature exposes callable parameter metadata.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-exact-decimal-rounding-modes",
    "track": "Python",
    "level": 2,
    "title": "Exact decimal rounding modes",
    "concept": "Explicit decimal rounding avoids binary floating-point ambiguity.",
    "example": "money('1.005')=='1.01'",
    "task": "Round a decimal string to two places using half-up rounding.",
    "starter": "def money(s):\n    pass",
    "hint": "Explicit decimal rounding avoids binary floating-point ambiguity.",
    "solution": "def money(s):\n    from decimal import Decimal,ROUND_HALF_UP\n    return str(Decimal(s).quantize(Decimal('0.01'),rounding=ROUND_HALF_UP))",
    "tests": "assert money('1.005')=='1.01'\nassert money('2')=='2.00'\nassert money('-1.005')=='-1.01'",
    "question": "Which principle applies to exact decimal rounding modes?",
    "options": [
      "Explicit decimal rounding avoids binary floating-point ambiguity.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-insertion-sort-inversions",
    "track": "DSA",
    "level": 3,
    "title": "Insertion sort inversions",
    "concept": "Each shift crosses exactly one inverted pair.",
    "example": "inversions([3,2,1])==3",
    "task": "Count inversions using insertion-style shifts.",
    "starter": "def inversions(a):\n    pass",
    "hint": "Each shift crosses exactly one inverted pair.",
    "solution": "def inversions(a):\n    b=list(a); count=0\n    for i in range(1,len(b)):\n        x=b[i]; j=i-1\n        while j>=0 and b[j]>x:\n            b[j+1]=b[j]; j-=1; count+=1\n        b[j+1]=x\n    return count",
    "tests": "assert inversions([3,2,1])==3\nassert inversions([1,1])==0\nassert inversions([])==0",
    "question": "Which principle applies to insertion sort inversions?",
    "options": [
      "Ignore input constraints",
      "Each shift crosses exactly one inverted pair.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-heap-top-k",
    "track": "DSA",
    "level": 3,
    "title": "Heap top k",
    "concept": "A bounded heap retains the best k candidates.",
    "example": "top([1,4,2,3],2)==[4,3]",
    "task": "Return the k largest values in descending order.",
    "starter": "def top(a,k):\n    pass",
    "hint": "A bounded heap retains the best k candidates.",
    "solution": "def top(a,k):\n    import heapq\n    return heapq.nlargest(k,a)",
    "tests": "assert top([1,4,2,3],2)==[4,3]\nassert top([],2)==[]\nassert top([1],0)==[]",
    "question": "Which principle applies to heap top k?",
    "options": [
      "A bounded heap retains the best k candidates.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-interval-scheduling",
    "track": "DSA",
    "level": 3,
    "title": "Interval scheduling",
    "concept": "Choosing the earliest finishing compatible interval leaves maximum room.",
    "example": "schedule([(0,3),(1,2),(2,4)])==2",
    "task": "Count maximum nonoverlapping half-open intervals.",
    "starter": "def schedule(a):\n    pass",
    "hint": "Choosing the earliest finishing compatible interval leaves maximum room.",
    "solution": "def schedule(a):\n    end=float('-inf'); count=0\n    for l,r in sorted(a,key=lambda x:x[1]):\n        if l>=end: count+=1; end=r\n    return count",
    "tests": "assert schedule([(0,3),(1,2),(2,4)])==2\nassert schedule([])==0\nassert schedule([(0,1),(1,2)])==2",
    "question": "Which principle applies to interval scheduling?",
    "options": [
      "Ignore input constraints",
      "Choosing the earliest finishing compatible interval leaves maximum room.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-meeting-room-allocation",
    "track": "DSA",
    "level": 3,
    "title": "Meeting room allocation",
    "concept": "Reuse the room with earliest finish whenever possible.",
    "example": "rooms([(0,3),(1,2),(2,4)])==2",
    "task": "Return minimum rooms for positive-length half-open meetings.",
    "starter": "def rooms(a):\n    pass",
    "hint": "Reuse the room with earliest finish whenever possible.",
    "solution": "def rooms(a):\n    import heapq\n    h=[]\n    for l,r in sorted(a):\n        if h and h[0]<=l: heapq.heappop(h)\n        heapq.heappush(h,r)\n    return len(h)",
    "tests": "assert rooms([(0,3),(1,2),(2,4)])==2\nassert rooms([])==0\nassert rooms([(0,1),(1,2)])==1",
    "question": "Which principle applies to meeting room allocation?",
    "options": [
      "Reuse the room with earliest finish whenever possible.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-minimum-jumps",
    "track": "DSA",
    "level": 3,
    "title": "Minimum jumps",
    "concept": "Each greedy layer expands the farthest reachable boundary.",
    "example": "jumps([2,3,1,1,4])==2",
    "task": "Find minimum jumps to last index, or -1, with nonnegative jump lengths.",
    "starter": "def jumps(a):\n    pass",
    "hint": "Each greedy layer expands the farthest reachable boundary.",
    "solution": "def jumps(a):\n    if len(a)<=1: return 0\n    end=far=count=0\n    for i in range(len(a)-1):\n        far=max(far,i+a[i])\n        if i==end:\n            if far==end: return -1\n            count+=1; end=far\n            if end>=len(a)-1: return count\n    return -1",
    "tests": "assert jumps([2,3,1,1,4])==2\nassert jumps([0,1])==-1\nassert jumps([1])==0",
    "question": "Which principle applies to minimum jumps?",
    "options": [
      "Ignore input constraints",
      "Each greedy layer expands the farthest reachable boundary.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-gas-station-circuit",
    "track": "DSA",
    "level": 3,
    "title": "Gas station circuit",
    "concept": "A failed segment cannot contain a feasible starting point.",
    "example": "station([1,2,3],[2,2,1])==1",
    "task": "Return a feasible circular starting index or -1.",
    "starter": "def station(g,c):\n    pass",
    "hint": "A failed segment cannot contain a feasible starting point.",
    "solution": "def station(g,c):\n    if not g or sum(g)<sum(c): return -1\n    start=balance=0\n    for i,(x,y) in enumerate(zip(g,c)):\n        balance+=x-y\n        if balance<0: start=i+1; balance=0\n    return start",
    "tests": "assert station([1,2,3],[2,2,1])==1\nassert station([1],[2])==-1\nassert station([2],[1])==0",
    "question": "Which principle applies to gas station circuit?",
    "options": [
      "A failed segment cannot contain a feasible starting point.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-trapping-rain-water",
    "track": "DSA",
    "level": 3,
    "title": "Trapping rain water",
    "concept": "The smaller known boundary determines water on that side.",
    "example": "water([3,0,2,0,4])==7",
    "task": "Compute water trapped between nonnegative bars.",
    "starter": "def water(a):\n    pass",
    "hint": "The smaller known boundary determines water on that side.",
    "solution": "def water(a):\n    l,r=0,len(a)-1\n    lm=rm=out=0\n    while l<=r:\n        if lm<=rm:\n            lm=max(lm,a[l]); out+=lm-a[l]; l+=1\n        else:\n            rm=max(rm,a[r]); out+=rm-a[r]; r-=1\n    return out",
    "tests": "assert water([3,0,2,0,4])==7\nassert water([])==0\nassert water([1,2,3])==0",
    "question": "Which principle applies to trapping rain water?",
    "options": [
      "Ignore input constraints",
      "The smaller known boundary determines water on that side.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-largest-histogram-rectangle",
    "track": "DSA",
    "level": 3,
    "title": "Largest histogram rectangle",
    "concept": "A shorter bar closes rectangles for taller pending bars.",
    "example": "rectangle([2,1,5,6,2,3])==10",
    "task": "Return largest rectangle area in nonnegative bar heights.",
    "starter": "def rectangle(a):\n    pass",
    "hint": "A shorter bar closes rectangles for taller pending bars.",
    "solution": "def rectangle(a):\n    s=[]; best=0\n    for i,h in enumerate(list(a)+[0]):\n        while s and a[s[-1]]>h:\n            v=a[s.pop()]; left=s[-1] if s else -1\n            best=max(best,v*(i-left-1))\n        s.append(i)\n    return best",
    "tests": "assert rectangle([2,1,5,6,2,3])==10\nassert rectangle([])==0\nassert rectangle([2,2])==4",
    "question": "Which principle applies to largest histogram rectangle?",
    "options": [
      "A shorter bar closes rectangles for taller pending bars.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-circular-next-greater",
    "track": "DSA",
    "level": 3,
    "title": "Circular next greater",
    "concept": "Scan twice but push each original index once.",
    "example": "circular([1,2,1])==[2,-1,2]",
    "task": "Find next greater values allowing one wraparound.",
    "starter": "def circular(a):\n    pass",
    "hint": "Scan twice but push each original index once.",
    "solution": "def circular(a):\n    n=len(a); out=[-1]*n; s=[]\n    for i in range(2*n):\n        j=i%n\n        while s and a[s[-1]]<a[j]: out[s.pop()]=a[j]\n        if i<n: s.append(j)\n    return out",
    "tests": "assert circular([1,2,1])==[2,-1,2]\nassert circular([])==[]\nassert circular([3])==[-1]",
    "question": "Which principle applies to circular next greater?",
    "options": [
      "Ignore input constraints",
      "Scan twice but push each original index once.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-minimum-covering-substring",
    "track": "DSA",
    "level": 3,
    "title": "Minimum covering substring",
    "concept": "Expand until all requirements hold, then shrink while valid.",
    "example": "cover('ADOBECODEBANC','ABC')=='BANC'",
    "task": "Return shortest substring containing target character multiplicities.",
    "starter": "def cover(s,t):\n    pass",
    "hint": "Expand until all requirements hold, then shrink while valid.",
    "solution": "def cover(s,t):\n    from collections import Counter\n    if not t: return ''\n    need=Counter(t); missing=len(t); l=0; best=''\n    for r,c in enumerate(s):\n        if need[c]>0: missing-=1\n        need[c]-=1\n        while missing==0:\n            if not best or r-l+1<len(best): best=s[l:r+1]\n            need[s[l]]+=1\n            if need[s[l]]>0: missing+=1\n            l+=1\n    return best",
    "tests": "assert cover('ADOBECODEBANC','ABC')=='BANC'\nassert cover('a','aa')==''\nassert cover('abc','')==''",
    "question": "Which principle applies to minimum covering substring?",
    "options": [
      "Expand until all requirements hold, then shrink while valid.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-anagram-window-indices",
    "track": "DSA",
    "level": 3,
    "title": "Anagram window indices",
    "concept": "Maintain counts for a fixed-width window.",
    "example": "anagrams('cbaebabacd','abc')==[0,6]",
    "task": "Find starts of windows matching a nonempty pattern's character counts.",
    "starter": "def anagrams(s,p):\n    pass",
    "hint": "Maintain counts for a fixed-width window.",
    "solution": "def anagrams(s,p):\n    from collections import Counter\n    k=len(p); target=Counter(p); cur=Counter(); out=[]\n    for i,c in enumerate(s):\n        cur[c]+=1\n        if i>=k:\n            x=s[i-k]; cur[x]-=1\n            if not cur[x]: del cur[x]\n        if i>=k-1 and cur==target: out.append(i-k+1)\n    return out",
    "tests": "assert anagrams('cbaebabacd','abc')==[0,6]\nassert anagrams('aaaa','aa')==[0,1,2]\nassert anagrams('a','ab')==[]",
    "question": "Which principle applies to anagram window indices?",
    "options": [
      "Ignore input constraints",
      "Maintain counts for a fixed-width window.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-tree-diameter",
    "track": "DSA",
    "level": 3,
    "title": "Tree diameter",
    "concept": "Combine left and right subtree heights at every node.",
    "example": "diameter((1,(2,None,None),(3,None,None)))==2",
    "task": "Return longest path length in edges for tuple nodes or None.",
    "starter": "def diameter(t):\n    pass",
    "hint": "Combine left and right subtree heights at every node.",
    "solution": "def diameter(t):\n    best=0\n    def height(n):\n        nonlocal best\n        if n is None: return 0\n        _,l,r=n; a,b=height(l),height(r)\n        best=max(best,a+b)\n        return 1+max(a,b)\n    height(t)\n    return best",
    "tests": "assert diameter((1,(2,None,None),(3,None,None)))==2\nassert diameter(None)==0\nassert diameter((1,None,None))==0",
    "question": "Which principle applies to tree diameter?",
    "options": [
      "Combine left and right subtree heights at every node.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-balanced-binary-tree",
    "track": "DSA",
    "level": 3,
    "title": "Balanced binary tree",
    "concept": "Propagate an imbalance sentinel during postorder traversal.",
    "example": "balanced(None)",
    "task": "Check whether every node's subtree heights differ by at most one.",
    "starter": "def balanced(t):\n    pass",
    "hint": "Propagate an imbalance sentinel during postorder traversal.",
    "solution": "def balanced(t):\n    def h(n):\n        if n is None: return 0\n        _,l,r=n; a,b=h(l),h(r)\n        if a<0 or b<0 or abs(a-b)>1: return -1\n        return 1+max(a,b)\n    return h(t)>=0",
    "tests": "assert balanced(None)\nassert balanced((1,(2,None,None),None))\nassert not balanced((1,(2,(3,None,None),None),None))",
    "question": "Which principle applies to balanced binary tree?",
    "options": [
      "Ignore input constraints",
      "Propagate an imbalance sentinel during postorder traversal.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-tree-path-sum",
    "track": "DSA",
    "level": 3,
    "title": "Tree path sum",
    "concept": "Subtract each visited value and accept only at a leaf.",
    "example": "path_sum((1,(2,None,None),None),3)",
    "task": "Check for a root-to-leaf path with the target sum.",
    "starter": "def path_sum(t,k):\n    pass",
    "hint": "Subtract each visited value and accept only at a leaf.",
    "solution": "def path_sum(t,k):\n    if t is None: return False\n    v,l,r=t\n    if l is None and r is None: return v==k\n    return path_sum(l,k-v) or path_sum(r,k-v)",
    "tests": "assert path_sum((1,(2,None,None),None),3)\nassert not path_sum((1,(2,None,None),None),1)\nassert not path_sum(None,0)",
    "question": "Which principle applies to tree path sum?",
    "options": [
      "Subtract each visited value and accept only at a leaf.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-trie-prefix-lookup",
    "track": "DSA",
    "level": 3,
    "title": "Trie prefix lookup",
    "concept": "Each trie edge represents one character.",
    "example": "prefix(['cat','car'],'ca')",
    "task": "Return whether any word begins with the prefix using a trie.",
    "starter": "def prefix(words,p):\n    pass",
    "hint": "Each trie edge represents one character.",
    "solution": "def prefix(words,p):\n    root={}\n    for w in words:\n        node=root\n        for c in w: node=node.setdefault(c,{})\n    node=root\n    for c in p:\n        if c not in node: return False\n        node=node[c]\n    return bool(words)",
    "tests": "assert prefix(['cat','car'],'ca')\nassert not prefix(['cat'],'dog')\nassert not prefix([],'')",
    "question": "Which principle applies to trie prefix lookup?",
    "options": [
      "Ignore input constraints",
      "Each trie edge represents one character.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-dijkstra-shortest-paths",
    "track": "DSA",
    "level": 3,
    "title": "Dijkstra shortest paths",
    "concept": "Relax edges from the cheapest unsettled vertex.",
    "example": "dijkstra({0:[(1,5),(2,1)],2:[(1,1)]},0)=={0:0,1:2,2:1}",
    "task": "Return reachable shortest distances for nonnegative weighted edges.",
    "starter": "def dijkstra(g,s):\n    pass",
    "hint": "Relax edges from the cheapest unsettled vertex.",
    "solution": "def dijkstra(g,s):\n    import heapq\n    d={s:0}; q=[(0,s)]\n    while q:\n        cost,u=heapq.heappop(q)\n        if cost!=d[u]: continue\n        for v,w in g.get(u,[]):\n            x=cost+w\n            if x<d.get(v,float('inf')): d[v]=x; heapq.heappush(q,(x,v))\n    return d",
    "tests": "assert dijkstra({0:[(1,5),(2,1)],2:[(1,1)]},0)=={0:0,1:2,2:1}\nassert dijkstra({},0)=={0:0}\nassert dijkstra({0:[(1,0)]},0)=={0:0,1:0}",
    "question": "Which principle applies to dijkstra shortest paths?",
    "options": [
      "Relax edges from the cheapest unsettled vertex.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-bellman-ford-relaxation",
    "track": "DSA",
    "level": 3,
    "title": "Bellman Ford relaxation",
    "concept": "Repeated edge relaxation allows paths of increasing edge count.",
    "example": "bellman(3,[(0,1,4),(1,2,-2)],0)==[0,4,2]",
    "task": "Return shortest distances from s in a graph without reachable negative cycles.",
    "starter": "def bellman(n,edges,s):\n    pass",
    "hint": "Repeated edge relaxation allows paths of increasing edge count.",
    "solution": "def bellman(n,edges,s):\n    d=[float('inf')]*n; d[s]=0\n    for _ in range(n-1):\n        for u,v,w in edges: d[v]=min(d[v],d[u]+w)\n    return d",
    "tests": "assert bellman(3,[(0,1,4),(1,2,-2)],0)==[0,4,2]\nassert bellman(1,[],0)==[0]\nassert bellman(2,[],0)==[0,float('inf')]",
    "question": "Which principle applies to bellman ford relaxation?",
    "options": [
      "Ignore input constraints",
      "Repeated edge relaxation allows paths of increasing edge count.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-floyd-warshall-distances",
    "track": "DSA",
    "level": 3,
    "title": "Floyd Warshall distances",
    "concept": "Allow one additional intermediate vertex per outer iteration.",
    "example": "all_pairs([[0,2,9],[9,0,3],[9,9,0]])[0][2]==5",
    "task": "Compute all-pairs shortest distances from a square distance matrix without negative cycles.",
    "starter": "def all_pairs(a):\n    pass",
    "hint": "Allow one additional intermediate vertex per outer iteration.",
    "solution": "def all_pairs(a):\n    d=[r[:] for r in a]\n    for k in range(len(d)):\n        for i in range(len(d)):\n            for j in range(len(d)): d[i][j]=min(d[i][j],d[i][k]+d[k][j])\n    return d",
    "tests": "assert all_pairs([[0,2,9],[9,0,3],[9,9,0]])[0][2]==5\nassert all_pairs([])==[]\nassert all_pairs([[0]])==[[0]]",
    "question": "Which principle applies to floyd warshall distances?",
    "options": [
      "Allow one additional intermediate vertex per outer iteration.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-bipartite-graph-coloring",
    "track": "DSA",
    "level": 3,
    "title": "Bipartite graph coloring",
    "concept": "Adjacent vertices must receive opposite colors.",
    "example": "bipartite({0:[1],1:[0]})",
    "task": "Check whether an undirected graph admits two colors.",
    "starter": "def bipartite(g):\n    pass",
    "hint": "Adjacent vertices must receive opposite colors.",
    "solution": "def bipartite(g):\n    color={}\n    for s in g:\n        if s in color: continue\n        color[s]=0; q=[s]\n        for u in q:\n            for v in g[u]:\n                if v not in color: color[v]=1-color[u]; q.append(v)\n                elif color[v]==color[u]: return False\n    return True",
    "tests": "assert bipartite({0:[1],1:[0]})\nassert not bipartite({0:[1,2],1:[0,2],2:[0,1]})\nassert bipartite({})",
    "question": "Which principle applies to bipartite graph coloring?",
    "options": [
      "Ignore input constraints",
      "Adjacent vertices must receive opposite colors.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-directed-cycle-detection",
    "track": "DSA",
    "level": 3,
    "title": "Directed cycle detection",
    "concept": "An edge to an active ancestor reveals a directed cycle.",
    "example": "directed_cycle({0:[1],1:[0]})",
    "task": "Detect a directed cycle using active recursion states.",
    "starter": "def directed_cycle(g):\n    pass",
    "hint": "An edge to an active ancestor reveals a directed cycle.",
    "solution": "def directed_cycle(g):\n    state={}\n    def visit(u):\n        if state.get(u)==1: return True\n        if state.get(u)==2: return False\n        state[u]=1\n        if any(visit(v) for v in g.get(u,[])): return True\n        state[u]=2\n        return False\n    return any(visit(u) for u in g)",
    "tests": "assert directed_cycle({0:[1],1:[0]})\nassert not directed_cycle({0:[1],1:[]})\nassert not directed_cycle({})",
    "question": "Which principle applies to directed cycle detection?",
    "options": [
      "An edge to an active ancestor reveals a directed cycle.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-kruskal-spanning-tree",
    "track": "DSA",
    "level": 3,
    "title": "Kruskal spanning tree",
    "concept": "Add cheapest edges that connect different components.",
    "example": "mst(3,[(0,1,2),(1,2,3),(0,2,9)])==5",
    "task": "Return minimum spanning forest weight for undirected weighted edges.",
    "starter": "def mst(n,edges):\n    pass",
    "hint": "Add cheapest edges that connect different components.",
    "solution": "def mst(n,edges):\n    p=list(range(n))\n    def root(x):\n        while p[x]!=x: x=p[x]\n        return x\n    out=0\n    for u,v,w in sorted(edges,key=lambda e:e[2]):\n        a,b=root(u),root(v)\n        if a!=b: p[a]=b; out+=w\n    return out",
    "tests": "assert mst(3,[(0,1,2),(1,2,3),(0,2,9)])==5\nassert mst(1,[])==0\nassert mst(2,[(0,1,-1)])==-1",
    "question": "Which principle applies to kruskal spanning tree?",
    "options": [
      "Ignore input constraints",
      "Add cheapest edges that connect different components.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-edit-distance",
    "track": "DSA",
    "level": 3,
    "title": "Edit distance",
    "concept": "Each state compares three possible final edit operations.",
    "example": "edit('kitten','sitting')==3",
    "task": "Return minimum insertion, deletion and substitution count.",
    "starter": "def edit(a,b):\n    pass",
    "hint": "Each state compares three possible final edit operations.",
    "solution": "def edit(a,b):\n    dp=list(range(len(b)+1))\n    for i,x in enumerate(a,1):\n        prev=dp[0]; dp[0]=i\n        for j,y in enumerate(b,1):\n            old=dp[j]; dp[j]=min(dp[j]+1,dp[j-1]+1,prev+(x!=y)); prev=old\n    return dp[-1]",
    "tests": "assert edit('kitten','sitting')==3\nassert edit('','abc')==3\nassert edit('a','a')==0",
    "question": "Which principle applies to edit distance?",
    "options": [
      "Each state compares three possible final edit operations.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-longest-increasing-subsequence",
    "track": "DSA",
    "level": 3,
    "title": "Longest increasing subsequence",
    "concept": "Maintain smallest possible tail for each subsequence length.",
    "example": "lis([10,9,2,5,3,7,101,18])==4",
    "task": "Return length of strictly increasing subsequence.",
    "starter": "def lis(a):\n    pass",
    "hint": "Maintain smallest possible tail for each subsequence length.",
    "solution": "def lis(a):\n    from bisect import bisect_left\n    t=[]\n    for x in a:\n        i=bisect_left(t,x)\n        if i==len(t): t.append(x)\n        else: t[i]=x\n    return len(t)",
    "tests": "assert lis([10,9,2,5,3,7,101,18])==4\nassert lis([])==0\nassert lis([2,2])==1",
    "question": "Which principle applies to longest increasing subsequence?",
    "options": [
      "Ignore input constraints",
      "Maintain smallest possible tail for each subsequence length.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-house-robber-optimization",
    "track": "DSA",
    "level": 3,
    "title": "House robber optimization",
    "concept": "Choose between skipping the current value and taking it with the previous compatible optimum.",
    "example": "rob([2,7,9,3,1])==12",
    "task": "Maximize sum of nonadjacent nonnegative values.",
    "starter": "def rob(a):\n    pass",
    "hint": "Choose between skipping the current value and taking it with the previous compatible optimum.",
    "solution": "def rob(a):\n    prev=cur=0\n    for x in a: prev,cur=cur,max(cur,prev+x)\n    return cur",
    "tests": "assert rob([2,7,9,3,1])==12\nassert rob([])==0\nassert rob([5])==5",
    "question": "Which principle applies to house robber optimization?",
    "options": [
      "Choose between skipping the current value and taking it with the previous compatible optimum.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-grid-path-counting",
    "track": "DSA",
    "level": 3,
    "title": "Grid path counting",
    "concept": "Each cell receives paths from above and left.",
    "example": "paths(3,3)==6",
    "task": "Count right/down paths in an obstacle-free grid.",
    "starter": "def paths(m,n):\n    pass",
    "hint": "Each cell receives paths from above and left.",
    "solution": "def paths(m,n):\n    if not m or not n: return 0\n    dp=[1]*n\n    for _ in range(1,m):\n        for j in range(1,n): dp[j]+=dp[j-1]\n    return dp[-1]",
    "tests": "assert paths(3,3)==6\nassert paths(1,5)==1\nassert paths(0,2)==0",
    "question": "Which principle applies to grid path counting?",
    "options": [
      "Ignore input constraints",
      "Each cell receives paths from above and left.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-partition-equal-subset",
    "track": "DSA",
    "level": 3,
    "title": "Partition equal subset",
    "concept": "Track reachable sums using each element at most once.",
    "example": "partition([1,5,11,5])",
    "task": "Determine whether nonnegative integers split into equal-sum subsets.",
    "starter": "def partition(a):\n    pass",
    "hint": "Track reachable sums using each element at most once.",
    "solution": "def partition(a):\n    s=sum(a)\n    if s%2: return False\n    reach={0}\n    for x in a: reach |= {v+x for v in reach if v+x<=s//2}\n    return s//2 in reach",
    "tests": "assert partition([1,5,11,5])\nassert not partition([1,2,3,5])\nassert partition([])",
    "question": "Which principle applies to partition equal subset?",
    "options": [
      "Track reachable sums using each element at most once.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-fenwick-prefix-sums",
    "track": "DSA",
    "level": 3,
    "title": "Fenwick prefix sums",
    "concept": "The lowest set bit determines the block covered by a tree index.",
    "example": "fenwick([1,2,3],[0,2,3])==[0,3,6]",
    "task": "Return prefix sums at requested exclusive endpoints using a Fenwick tree.",
    "starter": "def fenwick(a,queries):\n    pass",
    "hint": "The lowest set bit determines the block covered by a tree index.",
    "solution": "def fenwick(a,queries):\n    n=len(a); bit=[0]*(n+1)\n    for i,x in enumerate(a,1):\n        while i<=n: bit[i]+=x; i+=i&-i\n    out=[]\n    for i in queries:\n        s=0\n        while i: s+=bit[i]; i-=i&-i\n        out.append(s)\n    return out",
    "tests": "assert fenwick([1,2,3],[0,2,3])==[0,3,6]\nassert fenwick([], [0])==[0]\nassert fenwick([-2],[1])==[-2]",
    "question": "Which principle applies to fenwick prefix sums?",
    "options": [
      "Ignore input constraints",
      "The lowest set bit determines the block covered by a tree index.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-kmp-substring-search",
    "track": "DSA",
    "level": 3,
    "title": "KMP substring search",
    "concept": "Reuse the longest matching proper prefix after a mismatch.",
    "example": "kmp('ababaca','abaca')==2",
    "task": "Return first occurrence index of pattern or -1.",
    "starter": "def kmp(s,p):\n    pass",
    "hint": "Reuse the longest matching proper prefix after a mismatch.",
    "solution": "def kmp(s,p):\n    if not p: return 0\n    pi=[0]*len(p); j=0\n    for i in range(1,len(p)):\n        while j and p[i]!=p[j]: j=pi[j-1]\n        if p[i]==p[j]: j+=1\n        pi[i]=j\n    j=0\n    for i,c in enumerate(s):\n        while j and c!=p[j]: j=pi[j-1]\n        if c==p[j]: j+=1\n        if j==len(p): return i-j+1\n    return -1",
    "tests": "assert kmp('ababaca','abaca')==2\nassert kmp('abc','d')==-1\nassert kmp('','')==0",
    "question": "Which principle applies to kmp substring search?",
    "options": [
      "Reuse the longest matching proper prefix after a mismatch.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-n-queens-backtracking",
    "track": "DSA",
    "level": 3,
    "title": "N queens backtracking",
    "concept": "Track occupied columns and both diagonal identifiers.",
    "example": "queens(4)==2",
    "task": "Count placements of n nonattacking queens.",
    "starter": "def queens(n):\n    pass",
    "hint": "Track occupied columns and both diagonal identifiers.",
    "solution": "def queens(n):\n    def go(r,cols,d1,d2):\n        if r==n: return 1\n        return sum(go(r+1,cols|{c},d1|{r-c},d2|{r+c}) for c in range(n) if c not in cols and r-c not in d1 and r+c not in d2)\n    return go(0,set(),set(),set())",
    "tests": "assert queens(4)==2\nassert queens(1)==1\nassert queens(2)==0",
    "question": "Which principle applies to n queens backtracking?",
    "options": [
      "Ignore input constraints",
      "Track occupied columns and both diagonal identifiers.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-bearer-header-parsing",
    "track": "FastAPI",
    "level": 2,
    "title": "Bearer header parsing",
    "concept": "Parse the authorization scheme separately from credentials; token verification is a separate step.",
    "example": "bearer('Bearer abc')=='abc'",
    "task": "Extract a nonempty bearer token or return None.",
    "starter": "def bearer(s):\n    pass",
    "hint": "Parse the authorization scheme separately from credentials; token verification is a separate step.",
    "solution": "def bearer(s):\n    parts=s.split()\n    return parts[1] if len(parts)==2 and parts[0].lower()=='bearer' else None",
    "tests": "assert bearer('Bearer abc')=='abc'\nassert bearer('Basic abc') is None\nassert bearer('Bearer') is None",
    "question": "Which principle applies to bearer header parsing?",
    "options": [
      "Parse the authorization scheme separately from credentials; token verification is a separate step.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-content-type-negotiation",
    "track": "FastAPI",
    "level": 2,
    "title": "Content type negotiation",
    "concept": "Media type parameters are separate from the type/subtype.",
    "example": "media('Application/JSON; charset=utf-8')",
    "task": "Extract lowercase media type without parameters.",
    "starter": "def media(s):\n    pass",
    "hint": "Media type parameters are separate from the type/subtype.",
    "solution": "def media(s):\n    return s.split(';',1)[0].strip().lower()",
    "tests": "assert media('Application/JSON; charset=utf-8')=='application/json'\nassert media('text/plain')=='text/plain'\nassert media('')==''",
    "question": "Which principle applies to content type negotiation?",
    "options": [
      "Ignore input constraints",
      "Media type parameters are separate from the type/subtype.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-cors-origin-matching",
    "track": "FastAPI",
    "level": 2,
    "title": "CORS origin matching",
    "concept": "An origin includes scheme, host and port; prefix matching is unsafe.",
    "example": "allowed('https://a.com',['https://a.com'])",
    "task": "Check exact allowed origins without wildcard support.",
    "starter": "def allowed(origin,origins):\n    pass",
    "hint": "An origin includes scheme, host and port; prefix matching is unsafe.",
    "solution": "def allowed(origin,origins):\n    return origin in origins",
    "tests": "assert allowed('https://a.com',['https://a.com'])\nassert not allowed('https://a.com.evil',['https://a.com'])\nassert not allowed('null',[])",
    "question": "Which principle applies to cors origin matching?",
    "options": [
      "An origin includes scheme, host and port; prefix matching is unsafe.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-cursor-pagination",
    "track": "FastAPI",
    "level": 2,
    "title": "Cursor pagination",
    "concept": "A stable ordered cursor avoids offset shifts when earlier records change.",
    "example": "page([1,3,5],1,1)==[3]",
    "task": "Return up to limit sorted unique IDs greater than cursor.",
    "starter": "def page(ids,cursor,limit):\n    pass",
    "hint": "A stable ordered cursor avoids offset shifts when earlier records change.",
    "solution": "def page(ids,cursor,limit):\n    return [x for x in ids if x>cursor][:limit]",
    "tests": "assert page([1,3,5],1,1)==[3]\nassert page([1],1,5)==[]\nassert page([1,2],0,2)==[1,2]",
    "question": "Which principle applies to cursor pagination?",
    "options": [
      "Ignore input constraints",
      "A stable ordered cursor avoids offset shifts when earlier records change.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-patch-field-presence",
    "track": "FastAPI",
    "level": 2,
    "title": "Patch field presence",
    "concept": "Omitted fields and explicitly null fields have different meanings.",
    "example": "patch({'a':1},{'a':None},{'a'})=={'a':None}",
    "task": "Apply only explicitly supplied allowed fields, including None.",
    "starter": "def patch(old,changes,allowed):\n    pass",
    "hint": "Omitted fields and explicitly null fields have different meanings.",
    "solution": "def patch(old,changes,allowed):\n    return old|{k:v for k,v in changes.items() if k in allowed}",
    "tests": "assert patch({'a':1},{'a':None},{'a'})=={'a':None}\nassert patch({'a':1},{'b':2},{'a'})=={'a':1}\nassert patch({}, {},set())=={}",
    "question": "Which principle applies to patch field presence?",
    "options": [
      "Omitted fields and explicitly null fields have different meanings.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-etag-generation",
    "track": "FastAPI",
    "level": 2,
    "title": "ETag generation",
    "concept": "A strong validator identifies a particular representation.",
    "example": "len(etag(b'a'))==66",
    "task": "Generate a quoted SHA256 validator for response bytes.",
    "starter": "def etag(data):\n    pass",
    "hint": "A strong validator identifies a particular representation.",
    "solution": "def etag(data):\n    import hashlib\n    return '\"'+hashlib.sha256(data).hexdigest()+'\"'",
    "tests": "assert len(etag(b'a'))==66\nassert etag(b'a')==etag(b'a')\nassert etag(b'a')!=etag(b'b')",
    "question": "Which principle applies to etag generation?",
    "options": [
      "Ignore input constraints",
      "A strong validator identifies a particular representation.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-retry-backoff",
    "track": "FastAPI",
    "level": 2,
    "title": "Retry backoff",
    "concept": "Backoff reduces retry pressure; production clients also need jitter and retry limits.",
    "example": "delay(0,1,10)==1",
    "task": "Return capped exponential delay for zero-based retry attempt.",
    "starter": "def delay(attempt,base,cap):\n    pass",
    "hint": "Backoff reduces retry pressure; production clients also need jitter and retry limits.",
    "solution": "def delay(attempt,base,cap):\n    return min(cap,base*2**attempt)",
    "tests": "assert delay(0,1,10)==1\nassert delay(3,1,5)==5\nassert delay(2,2,20)==8",
    "question": "Which principle applies to retry backoff?",
    "options": [
      "Backoff reduces retry pressure; production clients also need jitter and retry limits.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-fixed-window-rate-limit",
    "track": "FastAPI",
    "level": 2,
    "title": "Fixed window rate limit",
    "concept": "Count requests per fixed time bucket; distributed production limits require atomic shared state.",
    "example": "accept([0,1,2,10],2,10)==[0,1,10]",
    "task": "Return accepted request timestamps for sorted nonnegative times.",
    "starter": "def accept(times,limit,window):\n    pass",
    "hint": "Count requests per fixed time bucket; distributed production limits require atomic shared state.",
    "solution": "def accept(times,limit,window):\n    counts={}; out=[]\n    for t in times:\n        k=t//window\n        if counts.get(k,0)<limit: counts[k]=counts.get(k,0)+1; out.append(t)\n    return out",
    "tests": "assert accept([0,1,2,10],2,10)==[0,1,10]\nassert accept([],1,10)==[]\nassert accept([0],0,10)==[]",
    "question": "Which principle applies to fixed window rate limit?",
    "options": [
      "Ignore input constraints",
      "Count requests per fixed time bucket; distributed production limits require atomic shared state.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-webhook-signature-verification",
    "track": "FastAPI",
    "level": 2,
    "title": "Webhook signature verification",
    "concept": "Authenticate the exact raw body with a shared secret and constant-time comparison.",
    "example": "verify(b'abc',b'key','9c196e32dc0175f86f4b1cb89289d6619de6bee699e4c378e68309ed97a1a6ab')",
    "task": "Verify a hexadecimal HMAC-SHA256 signature over raw bytes.",
    "starter": "def verify(body,key,signature):\n    pass",
    "hint": "Authenticate the exact raw body with a shared secret and constant-time comparison.",
    "solution": "def verify(body,key,signature):\n    import hmac,hashlib\n    return hmac.compare_digest(hmac.new(key,body,hashlib.sha256).hexdigest(),signature)",
    "tests": "assert verify(b'abc',b'key','9c196e32dc0175f86f4b1cb89289d6619de6bee699e4c378e68309ed97a1a6ab')\nassert not verify(b'abc',b'key','bad')\nassert not verify(b'',b'key','')",
    "question": "Which principle applies to webhook signature verification?",
    "options": [
      "Authenticate the exact raw body with a shared secret and constant-time comparison.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-request-correlation-ids",
    "track": "FastAPI",
    "level": 2,
    "title": "Request correlation IDs",
    "concept": "Validate externally supplied correlation identifiers before logging.",
    "example": "correlation('bad','new')=='new'",
    "task": "Preserve a valid UUID string or return a supplied fallback.",
    "starter": "def correlation(s,fallback):\n    pass",
    "hint": "Validate externally supplied correlation identifiers before logging.",
    "solution": "def correlation(s,fallback):\n    import uuid\n    try: return str(uuid.UUID(s))\n    except (ValueError,TypeError,AttributeError): return fallback",
    "tests": "assert correlation('bad','new')=='new'\nassert correlation('550e8400-e29b-41d4-a716-446655440000','new')=='550e8400-e29b-41d4-a716-446655440000'\nassert correlation(None,'new')=='new'",
    "question": "Which principle applies to request correlation ids?",
    "options": [
      "Ignore input constraints",
      "Validate externally supplied correlation identifiers before logging.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-structured-error-envelopes",
    "track": "FastAPI",
    "level": 2,
    "title": "Structured error envelopes",
    "concept": "Stable machine-readable error codes let clients handle failures reliably.",
    "example": "error('missing','Not found')=={'error':{'code':'missing','message':'Not found'}}",
    "task": "Construct a consistent error payload without leaking internal details.",
    "starter": "def error(code,message):\n    pass",
    "hint": "Stable machine-readable error codes let clients handle failures reliably.",
    "solution": "def error(code,message):\n    return {'error':{'code':code,'message':message}}",
    "tests": "assert error('missing','Not found')=={'error':{'code':'missing','message':'Not found'}}\nassert error('x','')['error']['message']==''\nassert error('a','b')['error']['code']=='a'",
    "question": "Which principle applies to structured error envelopes?",
    "options": [
      "Stable machine-readable error codes let clients handle failures reliably.",
      "Discard intermediate results",
      "Always use recursion"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-readiness-aggregation",
    "track": "FastAPI",
    "level": 2,
    "title": "Readiness aggregation",
    "concept": "Readiness determines whether traffic should be routed to an instance, unlike liveness.",
    "example": "ready({'db':True,'cache':True})",
    "task": "Report readiness only when every required dependency is healthy.",
    "starter": "def ready(checks):\n    pass",
    "hint": "Readiness determines whether traffic should be routed to an instance, unlike liveness.",
    "solution": "def ready(checks):\n    return all(checks.values())",
    "tests": "assert ready({'db':True,'cache':True})\nassert not ready({'db':False})\nassert ready({})",
    "question": "Which principle applies to readiness aggregation?",
    "options": [
      "Ignore input constraints",
      "Readiness determines whether traffic should be routed to an instance, unlike liveness.",
      "Return a constant"
    ],
    "answer": 1,
    "packages": []
  }
];
export const batchThreeGuides = {
  "Integer population count": {
    "why": "Each binary digit equal to one contributes to the population count.",
    "how": "Each binary digit equal to one contributes to the population count.",
    "steps": [
      "Count set bits in a nonnegative integer.",
      "return n.bit_count()",
      "Trace the example and run the boundary tests."
    ]
  },
  "Unicode normalization": {
    "why": "Canonical normalization combines equivalent Unicode sequences.",
    "how": "Canonical normalization combines equivalent Unicode sequences.",
    "steps": [
      "Normalize text to NFC.",
      "import unicodedata",
      "return unicodedata.normalize('NFC',s)",
      "Trace the example and run the boundary tests."
    ]
  },
  "URL query construction": {
    "why": "Percent encoding protects reserved delimiters.",
    "how": "Percent encoding protects reserved delimiters.",
    "steps": [
      "Encode a dictionary as a URL query string.",
      "from urllib.parse import urlencode",
      "return urlencode(d)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Safe literal parsing": {
    "why": "literal_eval accepts literal syntax rather than arbitrary expressions; limit untrusted input size.",
    "how": "literal_eval accepts literal syntax rather than arbitrary expressions; limit untrusted input size.",
    "steps": [
      "Parse a Python literal without executing arbitrary code.",
      "import ast",
      "return ast.literal_eval(s)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Heap merging streams": {
    "why": "A heap tracks the smallest available head from each stream.",
    "how": "A heap tracks the smallest available head from each stream.",
    "steps": [
      "Merge sorted finite streams lazily.",
      "import heapq",
      "return heapq.merge(*a)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Statistics median": {
    "why": "The median is the middle ordered value or mean of the two middle values.",
    "how": "The median is the middle ordered value or mean of the two middle values.",
    "steps": [
      "Find the median of nonempty numeric input.",
      "import statistics",
      "return statistics.median(a)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Immutable mapping views": {
    "why": "A mapping proxy blocks assignment through the view but reflects underlying changes.",
    "how": "A mapping proxy blocks assignment through the view but reflects underlying changes.",
    "steps": [
      "Return a read-only live view of a dictionary.",
      "from types import MappingProxyType",
      "return MappingProxyType(d)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Function signature inspection": {
    "why": "inspect.signature exposes callable parameter metadata.",
    "how": "inspect.signature exposes callable parameter metadata.",
    "steps": [
      "Return parameter names in declaration order.",
      "import inspect",
      "return list(inspect.signature(fn).parameters)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Exact decimal rounding modes": {
    "why": "Explicit decimal rounding avoids binary floating-point ambiguity.",
    "how": "Explicit decimal rounding avoids binary floating-point ambiguity.",
    "steps": [
      "Round a decimal string to two places using half-up rounding.",
      "from decimal import Decimal,ROUND_HALF_UP",
      "return str(Decimal(s).quantize(Decimal('0.01'),rounding=ROUND_HALF_UP))",
      "Trace the example and run the boundary tests."
    ]
  },
  "Insertion sort inversions": {
    "why": "Each shift crosses exactly one inverted pair.",
    "how": "Each shift crosses exactly one inverted pair.",
    "steps": [
      "Count inversions using insertion-style shifts.",
      "b=list(a); count=0",
      "for i in range(1,len(b)):",
      "x=b[i]; j=i-1",
      "while j>=0 and b[j]>x:",
      "b[j+1]=b[j]; j-=1; count+=1",
      "b[j+1]=x",
      "return count",
      "Trace the example and run the boundary tests."
    ]
  },
  "Heap top k": {
    "why": "A bounded heap retains the best k candidates.",
    "how": "A bounded heap retains the best k candidates.",
    "steps": [
      "Return the k largest values in descending order.",
      "import heapq",
      "return heapq.nlargest(k,a)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Interval scheduling": {
    "why": "Choosing the earliest finishing compatible interval leaves maximum room.",
    "how": "Choosing the earliest finishing compatible interval leaves maximum room.",
    "steps": [
      "Count maximum nonoverlapping half-open intervals.",
      "end=float('-inf'); count=0",
      "for l,r in sorted(a,key=lambda x:x[1]):",
      "if l>=end: count+=1; end=r",
      "return count",
      "Trace the example and run the boundary tests."
    ]
  },
  "Meeting room allocation": {
    "why": "Reuse the room with earliest finish whenever possible.",
    "how": "Reuse the room with earliest finish whenever possible.",
    "steps": [
      "Return minimum rooms for positive-length half-open meetings.",
      "import heapq",
      "h=[]",
      "for l,r in sorted(a):",
      "if h and h[0]<=l: heapq.heappop(h)",
      "heapq.heappush(h,r)",
      "return len(h)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Minimum jumps": {
    "why": "Each greedy layer expands the farthest reachable boundary.",
    "how": "Each greedy layer expands the farthest reachable boundary.",
    "steps": [
      "Find minimum jumps to last index, or -1, with nonnegative jump lengths.",
      "if len(a)<=1: return 0",
      "end=far=count=0",
      "for i in range(len(a)-1):",
      "far=max(far,i+a[i])",
      "if i==end:",
      "if far==end: return -1",
      "count+=1; end=far",
      "if end>=len(a)-1: return count",
      "return -1",
      "Trace the example and run the boundary tests."
    ]
  },
  "Gas station circuit": {
    "why": "A failed segment cannot contain a feasible starting point.",
    "how": "A failed segment cannot contain a feasible starting point.",
    "steps": [
      "Return a feasible circular starting index or -1.",
      "if not g or sum(g)<sum(c): return -1",
      "start=balance=0",
      "for i,(x,y) in enumerate(zip(g,c)):",
      "balance+=x-y",
      "if balance<0: start=i+1; balance=0",
      "return start",
      "Trace the example and run the boundary tests."
    ]
  },
  "Trapping rain water": {
    "why": "The smaller known boundary determines water on that side.",
    "how": "The smaller known boundary determines water on that side.",
    "steps": [
      "Compute water trapped between nonnegative bars.",
      "l,r=0,len(a)-1",
      "lm=rm=out=0",
      "while l<=r:",
      "if lm<=rm:",
      "lm=max(lm,a[l]); out+=lm-a[l]; l+=1",
      "else:",
      "rm=max(rm,a[r]); out+=rm-a[r]; r-=1",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Largest histogram rectangle": {
    "why": "A shorter bar closes rectangles for taller pending bars.",
    "how": "A shorter bar closes rectangles for taller pending bars.",
    "steps": [
      "Return largest rectangle area in nonnegative bar heights.",
      "s=[]; best=0",
      "for i,h in enumerate(list(a)+[0]):",
      "while s and a[s[-1]]>h:",
      "v=a[s.pop()]; left=s[-1] if s else -1",
      "best=max(best,v*(i-left-1))",
      "s.append(i)",
      "return best",
      "Trace the example and run the boundary tests."
    ]
  },
  "Circular next greater": {
    "why": "Scan twice but push each original index once.",
    "how": "Scan twice but push each original index once.",
    "steps": [
      "Find next greater values allowing one wraparound.",
      "n=len(a); out=[-1]*n; s=[]",
      "for i in range(2*n):",
      "j=i%n",
      "while s and a[s[-1]]<a[j]: out[s.pop()]=a[j]",
      "if i<n: s.append(j)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Minimum covering substring": {
    "why": "Expand until all requirements hold, then shrink while valid.",
    "how": "Expand until all requirements hold, then shrink while valid.",
    "steps": [
      "Return shortest substring containing target character multiplicities.",
      "from collections import Counter",
      "if not t: return ''",
      "need=Counter(t); missing=len(t); l=0; best=''",
      "for r,c in enumerate(s):",
      "if need[c]>0: missing-=1",
      "need[c]-=1",
      "while missing==0:",
      "if not best or r-l+1<len(best): best=s[l:r+1]",
      "need[s[l]]+=1",
      "if need[s[l]]>0: missing+=1",
      "l+=1",
      "return best",
      "Trace the example and run the boundary tests."
    ]
  },
  "Anagram window indices": {
    "why": "Maintain counts for a fixed-width window.",
    "how": "Maintain counts for a fixed-width window.",
    "steps": [
      "Find starts of windows matching a nonempty pattern's character counts.",
      "from collections import Counter",
      "k=len(p); target=Counter(p); cur=Counter(); out=[]",
      "for i,c in enumerate(s):",
      "cur[c]+=1",
      "if i>=k:",
      "x=s[i-k]; cur[x]-=1",
      "if not cur[x]: del cur[x]",
      "if i>=k-1 and cur==target: out.append(i-k+1)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Tree diameter": {
    "why": "Combine left and right subtree heights at every node.",
    "how": "Combine left and right subtree heights at every node.",
    "steps": [
      "Return longest path length in edges for tuple nodes or None.",
      "best=0",
      "def height(n):",
      "nonlocal best",
      "if n is None: return 0",
      "_,l,r=n; a,b=height(l),height(r)",
      "best=max(best,a+b)",
      "return 1+max(a,b)",
      "height(t)",
      "return best",
      "Trace the example and run the boundary tests."
    ]
  },
  "Balanced binary tree": {
    "why": "Propagate an imbalance sentinel during postorder traversal.",
    "how": "Propagate an imbalance sentinel during postorder traversal.",
    "steps": [
      "Check whether every node's subtree heights differ by at most one.",
      "def h(n):",
      "if n is None: return 0",
      "_,l,r=n; a,b=h(l),h(r)",
      "if a<0 or b<0 or abs(a-b)>1: return -1",
      "return 1+max(a,b)",
      "return h(t)>=0",
      "Trace the example and run the boundary tests."
    ]
  },
  "Tree path sum": {
    "why": "Subtract each visited value and accept only at a leaf.",
    "how": "Subtract each visited value and accept only at a leaf.",
    "steps": [
      "Check for a root-to-leaf path with the target sum.",
      "if t is None: return False",
      "v,l,r=t",
      "if l is None and r is None: return v==k",
      "return path_sum(l,k-v) or path_sum(r,k-v)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Trie prefix lookup": {
    "why": "Each trie edge represents one character.",
    "how": "Each trie edge represents one character.",
    "steps": [
      "Return whether any word begins with the prefix using a trie.",
      "root={}",
      "for w in words:",
      "node=root",
      "for c in w: node=node.setdefault(c,{})",
      "node=root",
      "for c in p:",
      "if c not in node: return False",
      "node=node[c]",
      "return bool(words)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Dijkstra shortest paths": {
    "why": "Relax edges from the cheapest unsettled vertex.",
    "how": "Relax edges from the cheapest unsettled vertex.",
    "steps": [
      "Return reachable shortest distances for nonnegative weighted edges.",
      "import heapq",
      "d={s:0}; q=[(0,s)]",
      "while q:",
      "cost,u=heapq.heappop(q)",
      "if cost!=d[u]: continue",
      "for v,w in g.get(u,[]):",
      "x=cost+w",
      "if x<d.get(v,float('inf')): d[v]=x; heapq.heappush(q,(x,v))",
      "return d",
      "Trace the example and run the boundary tests."
    ]
  },
  "Bellman Ford relaxation": {
    "why": "Repeated edge relaxation allows paths of increasing edge count.",
    "how": "Repeated edge relaxation allows paths of increasing edge count.",
    "steps": [
      "Return shortest distances from s in a graph without reachable negative cycles.",
      "d=[float('inf')]*n; d[s]=0",
      "for _ in range(n-1):",
      "for u,v,w in edges: d[v]=min(d[v],d[u]+w)",
      "return d",
      "Trace the example and run the boundary tests."
    ]
  },
  "Floyd Warshall distances": {
    "why": "Allow one additional intermediate vertex per outer iteration.",
    "how": "Allow one additional intermediate vertex per outer iteration.",
    "steps": [
      "Compute all-pairs shortest distances from a square distance matrix without negative cycles.",
      "d=[r[:] for r in a]",
      "for k in range(len(d)):",
      "for i in range(len(d)):",
      "for j in range(len(d)): d[i][j]=min(d[i][j],d[i][k]+d[k][j])",
      "return d",
      "Trace the example and run the boundary tests."
    ]
  },
  "Bipartite graph coloring": {
    "why": "Adjacent vertices must receive opposite colors.",
    "how": "Adjacent vertices must receive opposite colors.",
    "steps": [
      "Check whether an undirected graph admits two colors.",
      "color={}",
      "for s in g:",
      "if s in color: continue",
      "color[s]=0; q=[s]",
      "for u in q:",
      "for v in g[u]:",
      "if v not in color: color[v]=1-color[u]; q.append(v)",
      "elif color[v]==color[u]: return False",
      "return True",
      "Trace the example and run the boundary tests."
    ]
  },
  "Directed cycle detection": {
    "why": "An edge to an active ancestor reveals a directed cycle.",
    "how": "An edge to an active ancestor reveals a directed cycle.",
    "steps": [
      "Detect a directed cycle using active recursion states.",
      "state={}",
      "def visit(u):",
      "if state.get(u)==1: return True",
      "if state.get(u)==2: return False",
      "state[u]=1",
      "if any(visit(v) for v in g.get(u,[])): return True",
      "state[u]=2",
      "return False",
      "return any(visit(u) for u in g)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Kruskal spanning tree": {
    "why": "Add cheapest edges that connect different components.",
    "how": "Add cheapest edges that connect different components.",
    "steps": [
      "Return minimum spanning forest weight for undirected weighted edges.",
      "p=list(range(n))",
      "def root(x):",
      "while p[x]!=x: x=p[x]",
      "return x",
      "out=0",
      "for u,v,w in sorted(edges,key=lambda e:e[2]):",
      "a,b=root(u),root(v)",
      "if a!=b: p[a]=b; out+=w",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Edit distance": {
    "why": "Each state compares three possible final edit operations.",
    "how": "Each state compares three possible final edit operations.",
    "steps": [
      "Return minimum insertion, deletion and substitution count.",
      "dp=list(range(len(b)+1))",
      "for i,x in enumerate(a,1):",
      "prev=dp[0]; dp[0]=i",
      "for j,y in enumerate(b,1):",
      "old=dp[j]; dp[j]=min(dp[j]+1,dp[j-1]+1,prev+(x!=y)); prev=old",
      "return dp[-1]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Longest increasing subsequence": {
    "why": "Maintain smallest possible tail for each subsequence length.",
    "how": "Maintain smallest possible tail for each subsequence length.",
    "steps": [
      "Return length of strictly increasing subsequence.",
      "from bisect import bisect_left",
      "t=[]",
      "for x in a:",
      "i=bisect_left(t,x)",
      "if i==len(t): t.append(x)",
      "else: t[i]=x",
      "return len(t)",
      "Trace the example and run the boundary tests."
    ]
  },
  "House robber optimization": {
    "why": "Choose between skipping the current value and taking it with the previous compatible optimum.",
    "how": "Choose between skipping the current value and taking it with the previous compatible optimum.",
    "steps": [
      "Maximize sum of nonadjacent nonnegative values.",
      "prev=cur=0",
      "for x in a: prev,cur=cur,max(cur,prev+x)",
      "return cur",
      "Trace the example and run the boundary tests."
    ]
  },
  "Grid path counting": {
    "why": "Each cell receives paths from above and left.",
    "how": "Each cell receives paths from above and left.",
    "steps": [
      "Count right/down paths in an obstacle-free grid.",
      "if not m or not n: return 0",
      "dp=[1]*n",
      "for _ in range(1,m):",
      "for j in range(1,n): dp[j]+=dp[j-1]",
      "return dp[-1]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Partition equal subset": {
    "why": "Track reachable sums using each element at most once.",
    "how": "Track reachable sums using each element at most once.",
    "steps": [
      "Determine whether nonnegative integers split into equal-sum subsets.",
      "s=sum(a)",
      "if s%2: return False",
      "reach={0}",
      "for x in a: reach |= {v+x for v in reach if v+x<=s//2}",
      "return s//2 in reach",
      "Trace the example and run the boundary tests."
    ]
  },
  "Fenwick prefix sums": {
    "why": "The lowest set bit determines the block covered by a tree index.",
    "how": "The lowest set bit determines the block covered by a tree index.",
    "steps": [
      "Return prefix sums at requested exclusive endpoints using a Fenwick tree.",
      "n=len(a); bit=[0]*(n+1)",
      "for i,x in enumerate(a,1):",
      "while i<=n: bit[i]+=x; i+=i&-i",
      "out=[]",
      "for i in queries:",
      "s=0",
      "while i: s+=bit[i]; i-=i&-i",
      "out.append(s)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "KMP substring search": {
    "why": "Reuse the longest matching proper prefix after a mismatch.",
    "how": "Reuse the longest matching proper prefix after a mismatch.",
    "steps": [
      "Return first occurrence index of pattern or -1.",
      "if not p: return 0",
      "pi=[0]*len(p); j=0",
      "for i in range(1,len(p)):",
      "while j and p[i]!=p[j]: j=pi[j-1]",
      "if p[i]==p[j]: j+=1",
      "pi[i]=j",
      "j=0",
      "for i,c in enumerate(s):",
      "while j and c!=p[j]: j=pi[j-1]",
      "if c==p[j]: j+=1",
      "if j==len(p): return i-j+1",
      "return -1",
      "Trace the example and run the boundary tests."
    ]
  },
  "N queens backtracking": {
    "why": "Track occupied columns and both diagonal identifiers.",
    "how": "Track occupied columns and both diagonal identifiers.",
    "steps": [
      "Count placements of n nonattacking queens.",
      "def go(r,cols,d1,d2):",
      "if r==n: return 1",
      "return sum(go(r+1,cols|{c},d1|{r-c},d2|{r+c}) for c in range(n) if c not in cols and r-c not in d1 and r+c not in d2)",
      "return go(0,set(),set(),set())",
      "Trace the example and run the boundary tests."
    ]
  },
  "Bearer header parsing": {
    "why": "Parse the authorization scheme separately from credentials; token verification is a separate step.",
    "how": "Parse the authorization scheme separately from credentials; token verification is a separate step.",
    "steps": [
      "Extract a nonempty bearer token or return None.",
      "parts=s.split()",
      "return parts[1] if len(parts)==2 and parts[0].lower()=='bearer' else None",
      "Trace the example and run the boundary tests."
    ]
  },
  "Content type negotiation": {
    "why": "Media type parameters are separate from the type/subtype.",
    "how": "Media type parameters are separate from the type/subtype.",
    "steps": [
      "Extract lowercase media type without parameters.",
      "return s.split(';',1)[0].strip().lower()",
      "Trace the example and run the boundary tests."
    ]
  },
  "CORS origin matching": {
    "why": "An origin includes scheme, host and port; prefix matching is unsafe.",
    "how": "An origin includes scheme, host and port; prefix matching is unsafe.",
    "steps": [
      "Check exact allowed origins without wildcard support.",
      "return origin in origins",
      "Trace the example and run the boundary tests."
    ]
  },
  "Cursor pagination": {
    "why": "A stable ordered cursor avoids offset shifts when earlier records change.",
    "how": "A stable ordered cursor avoids offset shifts when earlier records change.",
    "steps": [
      "Return up to limit sorted unique IDs greater than cursor.",
      "return [x for x in ids if x>cursor][:limit]",
      "Trace the example and run the boundary tests."
    ]
  },
  "Patch field presence": {
    "why": "Omitted fields and explicitly null fields have different meanings.",
    "how": "Omitted fields and explicitly null fields have different meanings.",
    "steps": [
      "Apply only explicitly supplied allowed fields, including None.",
      "return old|{k:v for k,v in changes.items() if k in allowed}",
      "Trace the example and run the boundary tests."
    ]
  },
  "ETag generation": {
    "why": "A strong validator identifies a particular representation.",
    "how": "A strong validator identifies a particular representation.",
    "steps": [
      "Generate a quoted SHA256 validator for response bytes.",
      "import hashlib",
      "return '\"'+hashlib.sha256(data).hexdigest()+'\"'",
      "Trace the example and run the boundary tests."
    ]
  },
  "Retry backoff": {
    "why": "Backoff reduces retry pressure; production clients also need jitter and retry limits.",
    "how": "Backoff reduces retry pressure; production clients also need jitter and retry limits.",
    "steps": [
      "Return capped exponential delay for zero-based retry attempt.",
      "return min(cap,base*2**attempt)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Fixed window rate limit": {
    "why": "Count requests per fixed time bucket; distributed production limits require atomic shared state.",
    "how": "Count requests per fixed time bucket; distributed production limits require atomic shared state.",
    "steps": [
      "Return accepted request timestamps for sorted nonnegative times.",
      "counts={}; out=[]",
      "for t in times:",
      "k=t//window",
      "if counts.get(k,0)<limit: counts[k]=counts.get(k,0)+1; out.append(t)",
      "return out",
      "Trace the example and run the boundary tests."
    ]
  },
  "Webhook signature verification": {
    "why": "Authenticate the exact raw body with a shared secret and constant-time comparison.",
    "how": "Authenticate the exact raw body with a shared secret and constant-time comparison.",
    "steps": [
      "Verify a hexadecimal HMAC-SHA256 signature over raw bytes.",
      "import hmac,hashlib",
      "return hmac.compare_digest(hmac.new(key,body,hashlib.sha256).hexdigest(),signature)",
      "Trace the example and run the boundary tests."
    ]
  },
  "Request correlation IDs": {
    "why": "Validate externally supplied correlation identifiers before logging.",
    "how": "Validate externally supplied correlation identifiers before logging.",
    "steps": [
      "Preserve a valid UUID string or return a supplied fallback.",
      "import uuid",
      "try: return str(uuid.UUID(s))",
      "except (ValueError,TypeError,AttributeError): return fallback",
      "Trace the example and run the boundary tests."
    ]
  },
  "Structured error envelopes": {
    "why": "Stable machine-readable error codes let clients handle failures reliably.",
    "how": "Stable machine-readable error codes let clients handle failures reliably.",
    "steps": [
      "Construct a consistent error payload without leaking internal details.",
      "return {'error':{'code':code,'message':message}}",
      "Trace the example and run the boundary tests."
    ]
  },
  "Readiness aggregation": {
    "why": "Readiness determines whether traffic should be routed to an instance, unlike liveness.",
    "how": "Readiness determines whether traffic should be routed to an instance, unlike liveness.",
    "steps": [
      "Report readiness only when every required dependency is healthy.",
      "return all(checks.values())",
      "Trace the example and run the boundary tests."
    ]
  }
};
