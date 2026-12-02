export const batchTwo = [
  {
    "id": "Python-digit-extraction",
    "track": "Python",
    "title": "Digit extraction",
    "level": 1,
    "concept": "Repeated divmod separates the last decimal digit from the remaining integer.",
    "example": "digits(120)==[0,2,1]",
    "task": "Return digits of a nonnegative integer in reverse order.",
    "starter": "def digits(n):\n    pass",
    "hint": "Repeated divmod separates the last decimal digit from the remaining integer.",
    "solution": "def digits(n):\n    if n==0: return [0]\n    out=[]\n    while n:\n        n,d=divmod(n,10)\n        out.append(d)\n    return out",
    "tests": "assert digits(120)==[0,2,1]\nassert digits(0)==[0]\nassert digits(7)==[7]",
    "question": "What is the key idea behind digit extraction?",
    "options": [
      "Repeated divmod separates the last decimal digit from the remaining integer.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-greatest-common-divisor",
    "track": "Python",
    "title": "Greatest common divisor",
    "level": 1,
    "concept": "Euclid's algorithm preserves the GCD when replacing a,b with b,a%b.",
    "example": "gcd(24,18)==6",
    "task": "Find the nonnegative GCD of two integers.",
    "starter": "def gcd(a,b):\n    pass",
    "hint": "Euclid's algorithm preserves the GCD when replacing a,b with b,a%b.",
    "solution": "def gcd(a,b):\n    a,b=abs(a),abs(b)\n    while b: a,b=b,a%b\n    return a",
    "tests": "assert gcd(24,18)==6\nassert gcd(-8,12)==4\nassert gcd(0,0)==0",
    "question": "What is the key idea behind greatest common divisor?",
    "options": [
      "Discard all intermediate state",
      "Euclid's algorithm preserves the GCD when replacing a,b with b,a%b.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-least-common-multiple",
    "track": "Python",
    "title": "Least common multiple",
    "level": 1,
    "concept": "For nonzero integers, LCM times GCD equals the absolute product.",
    "example": "lcm(6,8)==24",
    "task": "Compute LCM, returning zero when either input is zero.",
    "starter": "def lcm(a,b):\n    pass",
    "hint": "For nonzero integers, LCM times GCD equals the absolute product.",
    "solution": "def lcm(a,b):\n    from math import gcd\n    return abs(a//gcd(a,b)*b) if a and b else 0",
    "tests": "assert lcm(6,8)==24\nassert lcm(0,0)==0\nassert lcm(-3,5)==15",
    "question": "What is the key idea behind least common multiple?",
    "options": [
      "For nonzero integers, LCM times GCD equals the absolute product.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-prime-factorization",
    "track": "Python",
    "title": "Prime factorization",
    "level": 2,
    "concept": "Divide out each factor repeatedly; after testing through the square root, a remaining number greater than one is prime.",
    "example": "factors(12)==[2,2,3]",
    "task": "Return prime factors of a positive integer with multiplicity.",
    "starter": "def factors(n):\n    pass",
    "hint": "Divide out each factor repeatedly; after testing through the square root, a remaining number greater than one is prime.",
    "solution": "def factors(n):\n    out=[]\n    d=2\n    while d*d<=n:\n        while n%d==0:\n            out.append(d)\n            n//=d\n        d+=1\n    if n>1: out.append(n)\n    return out",
    "tests": "assert factors(12)==[2,2,3]\nassert factors(1)==[]\nassert factors(17)==[17]",
    "question": "What is the key idea behind prime factorization?",
    "options": [
      "Discard all intermediate state",
      "Divide out each factor repeatedly; after testing through the square root, a remaining number greater than one is prime.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-base-conversion",
    "track": "Python",
    "title": "Base conversion",
    "level": 2,
    "concept": "Repeated division by a base yields digits from least significant to most significant.",
    "example": "convert(10,2)=='1010'",
    "task": "Convert a nonnegative integer to a string in base 2 through 10.",
    "starter": "def convert(n,base):\n    pass",
    "hint": "Repeated division by a base yields digits from least significant to most significant.",
    "solution": "def convert(n,base):\n    if n==0: return '0'\n    out=[]\n    while n:\n        n,r=divmod(n,base)\n        out.append(str(r))\n    return ''.join(reversed(out))",
    "tests": "assert convert(10,2)=='1010'\nassert convert(0,8)=='0'\nassert convert(25,5)=='100'",
    "question": "What is the key idea behind base conversion?",
    "options": [
      "Repeated division by a base yields digits from least significant to most significant.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-matrix-transpose",
    "track": "Python",
    "title": "Matrix transpose",
    "level": 1,
    "concept": "A transpose exchanges row and column indices. Rectangular matrices need not be square.",
    "example": "transpose([[1,2,3],[4,5,6]])==[[1,4],[2,5],[3,6]]",
    "task": "Transpose a rectangular matrix, returning lists.",
    "starter": "def transpose(a):\n    pass",
    "hint": "A transpose exchanges row and column indices. Rectangular matrices need not be square.",
    "solution": "def transpose(a):\n    return [list(col) for col in zip(*a)]",
    "tests": "assert transpose([[1,2,3],[4,5,6]])==[[1,4],[2,5],[3,6]]\nassert transpose([])==[]\nassert transpose([[1]])==[[1]]",
    "question": "What is the key idea behind matrix transpose?",
    "options": [
      "Discard all intermediate state",
      "A transpose exchanges row and column indices. Rectangular matrices need not be square.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-matrix-multiplication",
    "track": "Python",
    "title": "Matrix multiplication",
    "level": 2,
    "concept": "Each output entry is a dot product of one left row and one right column.",
    "example": "multiply([[1,2]],[[3],[4]])==[[11]]",
    "task": "Multiply compatible nonempty rectangular matrices.",
    "starter": "def multiply(a,b):\n    pass",
    "hint": "Each output entry is a dot product of one left row and one right column.",
    "solution": "def multiply(a,b):\n    cols=list(zip(*b))\n    return [[sum(x*y for x,y in zip(row,col)) for col in cols] for row in a]",
    "tests": "assert multiply([[1,2]],[[3],[4]])==[[11]]\nassert multiply([[1,0],[0,1]],[[2],[3]])==[[2],[3]]\nassert multiply([[0]],[[9]])==[[0]]",
    "question": "What is the key idea behind matrix multiplication?",
    "options": [
      "Each output entry is a dot product of one left row and one right column.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-sparse-vector-dot-product",
    "track": "Python",
    "title": "Sparse vector dot product",
    "level": 2,
    "concept": "A sparse dictionary stores only nonzero coordinates. Iterate the smaller mapping and look up matching coordinates.",
    "example": "dot({1:2,3:4},{3:5})==20",
    "task": "Compute a dot product of sparse vectors.",
    "starter": "def dot(a,b):\n    pass",
    "hint": "A sparse dictionary stores only nonzero coordinates. Iterate the smaller mapping and look up matching coordinates.",
    "solution": "def dot(a,b):\n    if len(a)>len(b): a,b=b,a\n    return sum(v*b.get(k,0) for k,v in a.items())",
    "tests": "assert dot({1:2,3:4},{3:5})==20\nassert dot({}, {1:3})==0\nassert dot({0:-2},{0:3})==-6",
    "question": "What is the key idea behind sparse vector dot product?",
    "options": [
      "Discard all intermediate state",
      "A sparse dictionary stores only nonzero coordinates. Iterate the smaller mapping and look up matching coordinates.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-run-length-decoding",
    "track": "Python",
    "title": "Run-length decoding",
    "level": 1,
    "concept": "A run stores a value and repetition count. Decoding expands each run in order.",
    "example": "decode([('a',2),('b',1)])=='aab'",
    "task": "Decode character/count pairs into text.",
    "starter": "def decode(runs):\n    pass",
    "hint": "A run stores a value and repetition count. Decoding expands each run in order.",
    "solution": "def decode(runs):\n    return ''.join(ch*n for ch,n in runs)",
    "tests": "assert decode([('a',2),('b',1)])=='aab'\nassert decode([])==''\nassert decode([('x',0)])==''",
    "question": "What is the key idea behind run-length decoding?",
    "options": [
      "A run stores a value and repetition count. Decoding expands each run in order.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-caesar-rotation",
    "track": "Python",
    "title": "Caesar rotation",
    "level": 1,
    "concept": "Modulo wraps alphabet positions into a fixed range. Nonalphabet characters can remain unchanged.",
    "example": "rotate('xyz!',3)=='abc!'",
    "task": "Rotate lowercase ASCII letters by k, preserving other characters.",
    "starter": "def rotate(s,k):\n    pass",
    "hint": "Modulo wraps alphabet positions into a fixed range. Nonalphabet characters can remain unchanged.",
    "solution": "def rotate(s,k):\n    return ''.join(chr((ord(c)-97+k)%26+97) if 'a'<=c<='z' else c for c in s)",
    "tests": "assert rotate('xyz!',3)=='abc!'\nassert rotate('a',-1)=='z'\nassert rotate('A',5)=='A'",
    "question": "What is the key idea behind caesar rotation?",
    "options": [
      "Discard all intermediate state",
      "Modulo wraps alphabet positions into a fixed range. Nonalphabet characters can remain unchanged.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-version-tuple-comparison",
    "track": "Python",
    "title": "Version tuple comparison",
    "level": 2,
    "concept": "Numeric components must be compared numerically, not lexicographically. Missing trailing components can represent zeros.",
    "example": "compare('1.10','1.2')==1",
    "task": "Compare dotted nonnegative integer versions, returning -1,0,1.",
    "starter": "def compare(a,b):\n    pass",
    "hint": "Numeric components must be compared numerically, not lexicographically. Missing trailing components can represent zeros.",
    "solution": "def compare(a,b):\n    from itertools import zip_longest\n    for x,y in zip_longest(map(int,a.split('.')),map(int,b.split('.')),fillvalue=0):\n        if x!=y: return 1 if x>y else -1\n    return 0",
    "tests": "assert compare('1.10','1.2')==1\nassert compare('1','1.0')==0\nassert compare('2','3')==-1",
    "question": "What is the key idea behind version tuple comparison?",
    "options": [
      "Numeric components must be compared numerically, not lexicographically. Missing trailing components can represent zeros.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-inventory-reconciliation",
    "track": "Python",
    "title": "Inventory reconciliation",
    "level": 2,
    "concept": "Aggregate signed quantity changes by key and remove zero balances after applying all changes.",
    "example": "stock([('a',3),('a',-3),('b',2)])=={'b':2}",
    "task": "Return nonzero stock balances after applying signed transactions.",
    "starter": "def stock(events):\n    pass",
    "hint": "Aggregate signed quantity changes by key and remove zero balances after applying all changes.",
    "solution": "def stock(events):\n    out={}\n    for item,delta in events: out[item]=out.get(item,0)+delta\n    return {k:v for k,v in out.items() if v}",
    "tests": "assert stock([('a',3),('a',-3),('b',2)])=={'b':2}\nassert stock([])=={}\nassert stock([('a',-1)])=={'a':-1}",
    "question": "What is the key idea behind inventory reconciliation?",
    "options": [
      "Discard all intermediate state",
      "Aggregate signed quantity changes by key and remove zero balances after applying all changes.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-nested-dictionary-lookup",
    "track": "Python",
    "title": "Nested dictionary lookup",
    "level": 2,
    "concept": "A path is a sequence of keys. At each step verify that the current value is a mapping before descending.",
    "example": "lookup({'a':{'b':0}},['a','b'])==0",
    "task": "Read a nested dictionary path, returning a default for missing keys.",
    "starter": "def lookup(data,path,default=None):\n    pass",
    "hint": "A path is a sequence of keys. At each step verify that the current value is a mapping before descending.",
    "solution": "def lookup(data,path,default=None):\n    for key in path:\n        if not isinstance(data,dict) or key not in data: return default\n        data=data[key]\n    return data",
    "tests": "assert lookup({'a':{'b':0}},['a','b'])==0\nassert lookup({'a':1},['a','b'],9)==9\nassert lookup({},[])=={}",
    "question": "What is the key idea behind nested dictionary lookup?",
    "options": [
      "A path is a sequence of keys. At each step verify that the current value is a mapping before descending.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-batch-chunking",
    "track": "Python",
    "title": "Batch chunking",
    "level": 1,
    "concept": "Stepping by the chunk size gives nonoverlapping slices. The final slice may be shorter.",
    "example": "chunks([1,2,3],2)==[[1,2],[3]]",
    "task": "Split a list into chunks of positive size k.",
    "starter": "def chunks(a,k):\n    pass",
    "hint": "Stepping by the chunk size gives nonoverlapping slices. The final slice may be shorter.",
    "solution": "def chunks(a,k):\n    return [a[i:i+k] for i in range(0,len(a),k)]",
    "tests": "assert chunks([1,2,3],2)==[[1,2],[3]]\nassert chunks([],3)==[]\nassert chunks([1],5)==[[1]]",
    "question": "What is the key idea behind batch chunking?",
    "options": [
      "Discard all intermediate state",
      "Stepping by the chunk size gives nonoverlapping slices. The final slice may be shorter.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-round-robin-iteration",
    "track": "Python",
    "title": "Round-robin iteration",
    "level": 2,
    "concept": "A queue of iterators lets each active iterator produce one item before returning to the back.",
    "example": "round_robin([[1,2,3],[4],[5,6]])==[1,4,5,2,6,3]",
    "task": "Interleave finite iterables fairly, skipping exhausted ones.",
    "starter": "def round_robin(items):\n    pass",
    "hint": "A queue of iterators lets each active iterator produce one item before returning to the back.",
    "solution": "def round_robin(items):\n    from collections import deque\n    q=deque(map(iter,items))\n    out=[]\n    while q:\n        it=q.popleft()\n        try: out.append(next(it))\n        except StopIteration: continue\n        q.append(it)\n    return out",
    "tests": "assert round_robin([[1,2,3],[4],[5,6]])==[1,4,5,2,6,3]\nassert round_robin([[],[1]])==[1]\nassert round_robin([])==[]",
    "question": "What is the key idea behind round-robin iteration?",
    "options": [
      "A queue of iterators lets each active iterator produce one item before returning to the back.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-selection-sort",
    "track": "DSA",
    "title": "Selection sort",
    "level": 1,
    "concept": "Select the minimum of the unsorted suffix and swap it into the next output position. Time is quadratic.",
    "example": "selection([3,1,2])==[1,2,3]",
    "task": "Return a selection-sorted copy.",
    "starter": "def selection(a):\n    pass",
    "hint": "Select the minimum of the unsorted suffix and swap it into the next output position. Time is quadratic.",
    "solution": "def selection(a):\n    b=list(a)\n    for i in range(len(b)):\n        j=min(range(i,len(b)),key=b.__getitem__)\n        b[i],b[j]=b[j],b[i]\n    return b",
    "tests": "assert selection([3,1,2])==[1,2,3]\nassert selection([])==[]\nassert selection([2,2,-1])==[-1,2,2]",
    "question": "What is the key idea behind selection sort?",
    "options": [
      "Discard all intermediate state",
      "Select the minimum of the unsorted suffix and swap it into the next output position. Time is quadratic.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-counting-sort",
    "track": "DSA",
    "title": "Counting sort",
    "level": 2,
    "concept": "Count occurrences of bounded integer keys, then emit keys in order. Cost depends on the key range.",
    "example": "count_sort([3,0,3,1],3)==[0,1,3,3]",
    "task": "Sort integers in the range 0 through k using counts.",
    "starter": "def count_sort(a,k):\n    pass",
    "hint": "Count occurrences of bounded integer keys, then emit keys in order. Cost depends on the key range.",
    "solution": "def count_sort(a,k):\n    counts=[0]*(k+1)\n    for x in a: counts[x]+=1\n    return [x for x,n in enumerate(counts) for _ in range(n)]",
    "tests": "assert count_sort([3,0,3,1],3)==[0,1,3,3]\nassert count_sort([],0)==[]\nassert count_sort([0,0],0)==[0,0]",
    "question": "What is the key idea behind counting sort?",
    "options": [
      "Count occurrences of bounded integer keys, then emit keys in order. Cost depends on the key range.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-merge-sort",
    "track": "DSA",
    "title": "Merge sort",
    "level": 2,
    "concept": "Split into halves, sort recursively and merge with two cursors. Time is O(n log n).",
    "example": "merge_sort([4,1,3,2])==[1,2,3,4]",
    "task": "Implement merge sort without built-in sorting.",
    "starter": "def merge_sort(a):\n    pass",
    "hint": "Split into halves, sort recursively and merge with two cursors. Time is O(n log n).",
    "solution": "def merge_sort(a):\n    if len(a)<=1: return list(a)\n    m=len(a)//2\n    l,r=merge_sort(a[:m]),merge_sort(a[m:])\n    i=j=0\n    out=[]\n    while i<len(l) and j<len(r):\n        if l[i]<=r[j]: out.append(l[i]); i+=1\n        else: out.append(r[j]); j+=1\n    return out+l[i:]+r[j:]",
    "tests": "assert merge_sort([4,1,3,2])==[1,2,3,4]\nassert merge_sort([])==[]\nassert merge_sort([2,-1,2])==[-1,2,2]",
    "question": "What is the key idea behind merge sort?",
    "options": [
      "Discard all intermediate state",
      "Split into halves, sort recursively and merge with two cursors. Time is O(n log n).",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-quickselect",
    "track": "DSA",
    "title": "Quickselect",
    "level": 2,
    "concept": "Partition around a pivot and recurse only into the partition containing the desired rank. Expected linear time with random pivots.",
    "example": "select([3,1,2],1)==2",
    "task": "Return the kth smallest value, using zero-based k.",
    "starter": "def select(a,k):\n    pass",
    "hint": "Partition around a pivot and recurse only into the partition containing the desired rank. Expected linear time with random pivots.",
    "solution": "def select(a,k):\n    import random\n    p=random.choice(a)\n    l=[x for x in a if x<p]\n    e=[x for x in a if x==p]\n    r=[x for x in a if x>p]\n    if k<len(l): return select(l,k)\n    if k<len(l)+len(e): return p\n    return select(r,k-len(l)-len(e))",
    "tests": "assert select([3,1,2],1)==2\nassert select([4,4,1],2)==4\nassert select([9],0)==9",
    "question": "What is the key idea behind quickselect?",
    "options": [
      "Partition around a pivot and recurse only into the partition containing the desired rank. Expected linear time with random pivots.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-lower-bound-search",
    "track": "DSA",
    "title": "Lower bound search",
    "level": 2,
    "concept": "Maintain a half-open interval containing the first index whose value is at least the target.",
    "example": "lower([1,2,2,4],2)==1",
    "task": "Return the insertion index before equal values in a sorted list.",
    "starter": "def lower(a,x):\n    pass",
    "hint": "Maintain a half-open interval containing the first index whose value is at least the target.",
    "solution": "def lower(a,x):\n    lo,hi=0,len(a)\n    while lo<hi:\n        m=(lo+hi)//2\n        if a[m]<x: lo=m+1\n        else: hi=m\n    return lo",
    "tests": "assert lower([1,2,2,4],2)==1\nassert lower([],3)==0\nassert lower([1,2],9)==2",
    "question": "What is the key idea behind lower bound search?",
    "options": [
      "Discard all intermediate state",
      "Maintain a half-open interval containing the first index whose value is at least the target.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-rotated-sorted-search",
    "track": "DSA",
    "title": "Rotated sorted search",
    "level": 2,
    "concept": "In a rotated array of distinct values, at least one half is sorted. Use its bounds to discard the impossible half.",
    "example": "rotated([4,5,1,2,3],2)==3",
    "task": "Find target index or -1 in a rotated sorted array of distinct integers.",
    "starter": "def rotated(a,x):\n    pass",
    "hint": "In a rotated array of distinct values, at least one half is sorted. Use its bounds to discard the impossible half.",
    "solution": "def rotated(a,x):\n    lo,hi=0,len(a)-1\n    while lo<=hi:\n        m=(lo+hi)//2\n        if a[m]==x: return m\n        if a[lo]<=a[m]:\n            if a[lo]<=x<a[m]: hi=m-1\n            else: lo=m+1\n        else:\n            if a[m]<x<=a[hi]: lo=m+1\n            else: hi=m-1\n    return -1",
    "tests": "assert rotated([4,5,1,2,3],2)==3\nassert rotated([],1)==-1\nassert rotated([1],2)==-1",
    "question": "What is the key idea behind rotated sorted search?",
    "options": [
      "In a rotated array of distinct values, at least one half is sorted. Use its bounds to discard the impossible half.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-binary-search-on-answer",
    "track": "DSA",
    "title": "Binary search on answer",
    "level": 3,
    "concept": "A monotonic feasibility predicate lets binary search find the smallest feasible candidate.",
    "example": "isqrt(15)==3",
    "task": "Find the integer floor square root of a nonnegative integer.",
    "starter": "def isqrt(n):\n    pass",
    "hint": "A monotonic feasibility predicate lets binary search find the smallest feasible candidate.",
    "solution": "def isqrt(n):\n    lo,hi=0,n+1\n    while lo+1<hi:\n        m=(lo+hi)//2\n        if m*m<=n: lo=m\n        else: hi=m\n    return lo",
    "tests": "assert isqrt(15)==3\nassert isqrt(0)==0\nassert isqrt(100)==10",
    "question": "What is the key idea behind binary search on answer?",
    "options": [
      "Discard all intermediate state",
      "A monotonic feasibility predicate lets binary search find the smallest feasible candidate.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-difference-arrays",
    "track": "DSA",
    "title": "Difference arrays",
    "level": 2,
    "concept": "A range addition changes only two boundaries in a difference array; a prefix scan reconstructs values.",
    "example": "range_add(4,[(0,2,2),(1,3,1)])==[2,3,3,1]",
    "task": "Apply inclusive range increments to a zero array of length n.",
    "starter": "def range_add(n,updates):\n    pass",
    "hint": "A range addition changes only two boundaries in a difference array; a prefix scan reconstructs values.",
    "solution": "def range_add(n,updates):\n    d=[0]*(n+1)\n    for l,r,v in updates:\n        d[l]+=v\n        d[r+1]-=v\n    from itertools import accumulate\n    return list(accumulate(d[:-1]))",
    "tests": "assert range_add(4,[(0,2,2),(1,3,1)])==[2,3,3,1]\nassert range_add(0,[])==[]\nassert range_add(1,[(0,0,-2)])==[-2]",
    "question": "What is the key idea behind difference arrays?",
    "options": [
      "A range addition changes only two boundaries in a difference array; a prefix scan reconstructs values.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-maximum-subarray-sum",
    "track": "DSA",
    "title": "Maximum subarray sum",
    "level": 2,
    "concept": "Kadane's invariant tracks the best sum ending at the current position, either extending or starting fresh.",
    "example": "max_sum([-2,3,-1,4])==6",
    "task": "Find the maximum sum of a nonempty contiguous subarray.",
    "starter": "def max_sum(a):\n    pass",
    "hint": "Kadane's invariant tracks the best sum ending at the current position, either extending or starting fresh.",
    "solution": "def max_sum(a):\n    best=ending=a[0]\n    for x in a[1:]:\n        ending=max(x,ending+x)\n        best=max(best,ending)\n    return best",
    "tests": "assert max_sum([-2,3,-1,4])==6\nassert max_sum([-5,-2])==-2\nassert max_sum([0])==0",
    "question": "What is the key idea behind maximum subarray sum?",
    "options": [
      "Discard all intermediate state",
      "Kadane's invariant tracks the best sum ending at the current position, either extending or starting fresh.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-product-except-self",
    "track": "DSA",
    "title": "Product except self",
    "level": 2,
    "concept": "Multiply prefix and suffix products to exclude the current position without division.",
    "example": "products([1,2,3,4])==[24,12,8,6]",
    "task": "Return products of all other elements for every index.",
    "starter": "def products(a):\n    pass",
    "hint": "Multiply prefix and suffix products to exclude the current position without division.",
    "solution": "def products(a):\n    out=[1]*len(a)\n    p=1\n    for i,x in enumerate(a):\n        out[i]=p\n        p*=x\n    p=1\n    for i in range(len(a)-1,-1,-1):\n        out[i]*=p\n        p*=a[i]\n    return out",
    "tests": "assert products([1,2,3,4])==[24,12,8,6]\nassert products([0,2,3])==[6,0,0]\nassert products([])==[]",
    "question": "What is the key idea behind product except self?",
    "options": [
      "Multiply prefix and suffix products to exclude the current position without division.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-majority-vote",
    "track": "DSA",
    "title": "Majority vote",
    "level": 2,
    "concept": "Boyer-Moore cancels unequal pairs. If a strict majority exists, its candidate survives; verify it in a second pass.",
    "example": "majority([2,1,2])==2",
    "task": "Return the strict majority integer or None.",
    "starter": "def majority(a):\n    pass",
    "hint": "Boyer-Moore cancels unequal pairs. If a strict majority exists, its candidate survives; verify it in a second pass.",
    "solution": "def majority(a):\n    candidate=None\n    count=0\n    for x in a:\n        if count==0: candidate=x\n        count+=1 if x==candidate else -1\n    return candidate if a.count(candidate)>len(a)//2 else None",
    "tests": "assert majority([2,1,2])==2\nassert majority([1,2]) is None\nassert majority([]) is None",
    "question": "What is the key idea behind majority vote?",
    "options": [
      "Discard all intermediate state",
      "Boyer-Moore cancels unequal pairs. If a strict majority exists, its candidate survives; verify it in a second pass.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-dutch-national-flag",
    "track": "DSA",
    "title": "Dutch national flag",
    "level": 2,
    "concept": "Maintain regions for zeros, ones and twos. A swap from the unknown right region must be examined again.",
    "example": "colors([2,0,1,2,0])==[0,0,1,2,2]",
    "task": "Sort a list containing only 0,1,2 in one partition pass.",
    "starter": "def colors(a):\n    pass",
    "hint": "Maintain regions for zeros, ones and twos. A swap from the unknown right region must be examined again.",
    "solution": "def colors(a):\n    b=list(a)\n    l=i=0\n    r=len(b)-1\n    while i<=r:\n        if b[i]==0:\n            b[l],b[i]=b[i],b[l]\n            l+=1; i+=1\n        elif b[i]==2:\n            b[r],b[i]=b[i],b[r]\n            r-=1\n        else: i+=1\n    return b",
    "tests": "assert colors([2,0,1,2,0])==[0,0,1,2,2]\nassert colors([])==[]\nassert colors([2,2])==[2,2]",
    "question": "What is the key idea behind dutch national flag?",
    "options": [
      "Maintain regions for zeros, ones and twos. A swap from the unknown right region must be examined again.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-next-greater-element",
    "track": "DSA",
    "title": "Next greater element",
    "level": 2,
    "concept": "A decreasing stack holds indices waiting for a strictly greater value. Each index is pushed and popped at most once.",
    "example": "next_greater([2,1,3])==[3,3,-1]",
    "task": "Return the next strictly greater value to the right, or -1.",
    "starter": "def next_greater(a):\n    pass",
    "hint": "A decreasing stack holds indices waiting for a strictly greater value. Each index is pushed and popped at most once.",
    "solution": "def next_greater(a):\n    out=[-1]*len(a)\n    stack=[]\n    for i,x in enumerate(a):\n        while stack and a[stack[-1]]<x: out[stack.pop()]=x\n        stack.append(i)\n    return out",
    "tests": "assert next_greater([2,1,3])==[3,3,-1]\nassert next_greater([2,2])==[-1,-1]\nassert next_greater([])==[]",
    "question": "What is the key idea behind next greater element?",
    "options": [
      "Discard all intermediate state",
      "A decreasing stack holds indices waiting for a strictly greater value. Each index is pushed and popped at most once.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-stock-span",
    "track": "DSA",
    "title": "Stock span",
    "level": 2,
    "concept": "A decreasing stack of indices locates the previous strictly higher price, allowing spans to skip lower prices.",
    "example": "span([100,80,80,90])==[1,1,2,3]",
    "task": "Return consecutive days ending today with price at most today's price.",
    "starter": "def span(a):\n    pass",
    "hint": "A decreasing stack of indices locates the previous strictly higher price, allowing spans to skip lower prices.",
    "solution": "def span(a):\n    stack=[]\n    out=[]\n    for i,x in enumerate(a):\n        while stack and a[stack[-1]]<=x: stack.pop()\n        out.append(i-stack[-1] if stack else i+1)\n        stack.append(i)\n    return out",
    "tests": "assert span([100,80,80,90])==[1,1,2,3]\nassert span([])==[]\nassert span([1,2,3])==[1,2,3]",
    "question": "What is the key idea behind stock span?",
    "options": [
      "A decreasing stack of indices locates the previous strictly higher price, allowing spans to skip lower prices.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-postfix-expression-evaluation",
    "track": "DSA",
    "title": "Postfix expression evaluation",
    "level": 2,
    "concept": "A stack stores operands; operators pop the right operand first and then the left.",
    "example": "postfix(['3','2','-'])==1",
    "task": "Evaluate valid postfix tokens with integer +,-,* operators.",
    "starter": "def postfix(tokens):\n    pass",
    "hint": "A stack stores operands; operators pop the right operand first and then the left.",
    "solution": "def postfix(tokens):\n    import operator\n    ops={'+':operator.add,'-':operator.sub,'*':operator.mul}\n    s=[]\n    for t in tokens:\n        if t in ops:\n            b,a=s.pop(),s.pop()\n            s.append(ops[t](a,b))\n        else: s.append(int(t))\n    return s[0]",
    "tests": "assert postfix(['3','2','-'])==1\nassert postfix(['2','3','4','*','+'])==14\nassert postfix(['-7'])==-7",
    "question": "What is the key idea behind postfix expression evaluation?",
    "options": [
      "Discard all intermediate state",
      "A stack stores operands; operators pop the right operand first and then the left.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-circular-queue-simulation",
    "track": "DSA",
    "title": "Circular queue simulation",
    "level": 2,
    "concept": "A fixed array and modular head index implement a queue without shifting elements.",
    "example": "simulate(2,[1,2,3,None,4,None,None])==[1,2,4]",
    "task": "Process enqueue integers and None dequeue operations, ignoring enqueue when full and returning None for empty dequeue.",
    "starter": "def simulate(cap,ops):\n    pass",
    "hint": "A fixed array and modular head index implement a queue without shifting elements.",
    "solution": "def simulate(cap,ops):\n    a=[None]*cap\n    head=size=0\n    out=[]\n    for x in ops:\n        if x is None:\n            if size:\n                out.append(a[head]); head=(head+1)%cap; size-=1\n            else: out.append(None)\n        elif size<cap:\n            a[(head+size)%cap]=x; size+=1\n    return out",
    "tests": "assert simulate(2,[1,2,3,None,4,None,None])==[1,2,4]\nassert simulate(1,[None])==[None]\nassert simulate(0,[1,None])==[None]",
    "question": "What is the key idea behind circular queue simulation?",
    "options": [
      "A fixed array and modular head index implement a queue without shifting elements.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-sliding-window-maximum",
    "track": "DSA",
    "title": "Sliding window maximum",
    "level": 3,
    "concept": "A monotonic deque keeps candidate indices in decreasing value order and removes expired indices from the front.",
    "example": "window_max([1,3,2,5],2)==[3,3,5]",
    "task": "Return maxima of all windows of valid positive width k.",
    "starter": "def window_max(a,k):\n    pass",
    "hint": "A monotonic deque keeps candidate indices in decreasing value order and removes expired indices from the front.",
    "solution": "def window_max(a,k):\n    from collections import deque\n    q=deque()\n    out=[]\n    for i,x in enumerate(a):\n        while q and q[0]<=i-k: q.popleft()\n        while q and a[q[-1]]<=x: q.pop()\n        q.append(i)\n        if i>=k-1: out.append(a[q[0]])\n    return out",
    "tests": "assert window_max([1,3,2,5],2)==[3,3,5]\nassert window_max([2,2],1)==[2,2]\nassert window_max([1],2)==[]",
    "question": "What is the key idea behind sliding window maximum?",
    "options": [
      "Discard all intermediate state",
      "A monotonic deque keeps candidate indices in decreasing value order and removes expired indices from the front.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-longest-unique-substring",
    "track": "DSA",
    "title": "Longest unique substring",
    "level": 2,
    "concept": "Track last seen indices and move the left boundary past duplicates without moving it backward.",
    "example": "unique_length('abba')==2",
    "task": "Return the length of the longest substring without repeated characters.",
    "starter": "def unique_length(s):\n    pass",
    "hint": "Track last seen indices and move the left boundary past duplicates without moving it backward.",
    "solution": "def unique_length(s):\n    last={}\n    l=best=0\n    for r,c in enumerate(s):\n        l=max(l,last.get(c,-1)+1)\n        last[c]=r\n        best=max(best,r-l+1)\n    return best",
    "tests": "assert unique_length('abba')==2\nassert unique_length('')==0\nassert unique_length('abcabc')==3",
    "question": "What is the key idea behind longest unique substring?",
    "options": [
      "Track last seen indices and move the left boundary past duplicates without moving it backward.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-subarray-sum-counts",
    "track": "DSA",
    "title": "Subarray sum counts",
    "level": 2,
    "concept": "A prefix sum difference equals a subarray sum. Count prior prefixes equal to current prefix minus target.",
    "example": "count_sum([1,1,1],2)==2",
    "task": "Count contiguous subarrays summing to k, including negative values.",
    "starter": "def count_sum(a,k):\n    pass",
    "hint": "A prefix sum difference equals a subarray sum. Count prior prefixes equal to current prefix minus target.",
    "solution": "def count_sum(a,k):\n    seen={0:1}\n    p=out=0\n    for x in a:\n        p+=x\n        out+=seen.get(p-k,0)\n        seen[p]=seen.get(p,0)+1\n    return out",
    "tests": "assert count_sum([1,1,1],2)==2\nassert count_sum([1,-1,0],0)==3\nassert count_sum([],0)==0",
    "question": "What is the key idea behind subarray sum counts?",
    "options": [
      "Discard all intermediate state",
      "A prefix sum difference equals a subarray sum. Count prior prefixes equal to current prefix minus target.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-linked-list-cycle-detection",
    "track": "DSA",
    "title": "Linked list cycle detection",
    "level": 2,
    "concept": "A slow pointer advances one step and a fast pointer two; a cycle forces them to meet.",
    "example": "cycle([1,2,1])",
    "task": "Given next-index links with -1 as end, detect a cycle reachable from index zero.",
    "starter": "def cycle(links):\n    pass",
    "hint": "A slow pointer advances one step and a fast pointer two; a cycle forces them to meet.",
    "solution": "def cycle(links):\n    if not links: return False\n    s=f=0\n    while f!=-1 and links[f]!=-1:\n        s=links[s]\n        f=links[links[f]]\n        if s==f: return True\n    return False",
    "tests": "assert cycle([1,2,1])\nassert not cycle([1,-1])\nassert not cycle([])",
    "question": "What is the key idea behind linked list cycle detection?",
    "options": [
      "A slow pointer advances one step and a fast pointer two; a cycle forces them to meet.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-linked-list-middle",
    "track": "DSA",
    "title": "Linked list middle",
    "level": 2,
    "concept": "Fast and slow pointers find the middle without first counting nodes.",
    "example": "middle([1,2,3,-1])==2",
    "task": "Return the middle index of an acyclic next-index list starting at zero, choosing the second middle.",
    "starter": "def middle(links):\n    pass",
    "hint": "Fast and slow pointers find the middle without first counting nodes.",
    "solution": "def middle(links):\n    if not links: return -1\n    s=f=0\n    while f!=-1 and links[f]!=-1:\n        s=links[s]\n        f=links[links[f]]\n    return s",
    "tests": "assert middle([1,2,3,-1])==2\nassert middle([-1])==0\nassert middle([])==-1",
    "question": "What is the key idea behind linked list middle?",
    "options": [
      "Discard all intermediate state",
      "Fast and slow pointers find the middle without first counting nodes.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-tree-inorder-traversal",
    "track": "DSA",
    "title": "Tree inorder traversal",
    "level": 2,
    "concept": "Inorder visits left subtree, root, then right subtree. For a BST it yields sorted keys.",
    "example": "inorder((2,(1,None,None),(3,None,None)))==[1,2,3]",
    "task": "Traverse a tree represented by (value,left,right) tuples or None.",
    "starter": "def inorder(t):\n    pass",
    "hint": "Inorder visits left subtree, root, then right subtree. For a BST it yields sorted keys.",
    "solution": "def inorder(t):\n    if t is None: return []\n    v,l,r=t\n    return inorder(l)+[v]+inorder(r)",
    "tests": "assert inorder((2,(1,None,None),(3,None,None)))==[1,2,3]\nassert inorder(None)==[]\nassert inorder((7,None,None))==[7]",
    "question": "What is the key idea behind tree inorder traversal?",
    "options": [
      "Inorder visits left subtree, root, then right subtree. For a BST it yields sorted keys.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-tree-level-order",
    "track": "DSA",
    "title": "Tree level order",
    "level": 2,
    "concept": "Breadth-first traversal processes the current queue length as one level before moving deeper.",
    "example": "levels((1,(2,None,None),(3,None,None)))==[[1],[2,3]]",
    "task": "Return tree values grouped by depth using tuple nodes.",
    "starter": "def levels(t):\n    pass",
    "hint": "Breadth-first traversal processes the current queue length as one level before moving deeper.",
    "solution": "def levels(t):\n    from collections import deque\n    if t is None: return []\n    q=deque([t]); out=[]\n    while q:\n        row=[]\n        for _ in range(len(q)):\n            v,l,r=q.popleft(); row.append(v)\n            if l is not None: q.append(l)\n            if r is not None: q.append(r)\n        out.append(row)\n    return out",
    "tests": "assert levels((1,(2,None,None),(3,None,None)))==[[1],[2,3]]\nassert levels(None)==[]\nassert levels((0,None,None))==[[0]]",
    "question": "What is the key idea behind tree level order?",
    "options": [
      "Discard all intermediate state",
      "Breadth-first traversal processes the current queue length as one level before moving deeper.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-validate-binary-search-tree",
    "track": "DSA",
    "title": "Validate binary search tree",
    "level": 2,
    "concept": "Every node must satisfy bounds inherited from all ancestors, not just its parent.",
    "example": "valid((2,(1,None,None),(3,None,None)))",
    "task": "Validate a strict BST represented by tuple nodes.",
    "starter": "def valid(t,lo=float('-inf'),hi=float('inf')):\n    pass",
    "hint": "Every node must satisfy bounds inherited from all ancestors, not just its parent.",
    "solution": "def valid(t,lo=float('-inf'),hi=float('inf')):\n    if t is None: return True\n    v,l,r=t\n    return lo<v<hi and valid(l,lo,v) and valid(r,v,hi)",
    "tests": "assert valid((2,(1,None,None),(3,None,None)))\nassert not valid((5,(2,None,(6,None,None)),None))\nassert valid(None)",
    "question": "What is the key idea behind validate binary search tree?",
    "options": [
      "Every node must satisfy bounds inherited from all ancestors, not just its parent.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-lowest-common-ancestor-in-bst",
    "track": "DSA",
    "title": "Lowest common ancestor in BST",
    "level": 2,
    "concept": "If both keys are smaller or larger than the root, descend that side; otherwise the root separates them.",
    "example": "lca((2,(1,None,None),(3,None,None)),1,3)==2",
    "task": "Find the LCA value for two existing keys in a strict BST.",
    "starter": "def lca(t,a,b):\n    pass",
    "hint": "If both keys are smaller or larger than the root, descend that side; otherwise the root separates them.",
    "solution": "def lca(t,a,b):\n    while t is not None:\n        v,l,r=t\n        if max(a,b)<v: t=l\n        elif min(a,b)>v: t=r\n        else: return v",
    "tests": "assert lca((2,(1,None,None),(3,None,None)),1,3)==2\nassert lca((2,(1,None,None),None),1,1)==1\nassert lca((2,None,None),2,2)==2",
    "question": "What is the key idea behind lowest common ancestor in bst?",
    "options": [
      "Discard all intermediate state",
      "If both keys are smaller or larger than the root, descend that side; otherwise the root separates them.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-graph-connected-components",
    "track": "DSA",
    "title": "Graph connected components",
    "level": 2,
    "concept": "Start a traversal from each unvisited vertex; each traversal identifies one connected component of an undirected graph.",
    "example": "components({0:[1],1:[0],2:[]})==2",
    "task": "Count connected components in an adjacency dictionary containing all vertices.",
    "starter": "def components(g):\n    pass",
    "hint": "Start a traversal from each unvisited vertex; each traversal identifies one connected component of an undirected graph.",
    "solution": "def components(g):\n    seen=set(); count=0\n    for v in g:\n        if v in seen: continue\n        count+=1; stack=[v]; seen.add(v)\n        while stack:\n            for w in g[stack.pop()]:\n                if w not in seen: seen.add(w); stack.append(w)\n    return count",
    "tests": "assert components({0:[1],1:[0],2:[]})==2\nassert components({})==0\nassert components({0:[]})==1",
    "question": "What is the key idea behind graph connected components?",
    "options": [
      "Start a traversal from each unvisited vertex; each traversal identifies one connected component of an undirected graph.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-unweighted-shortest-path",
    "track": "DSA",
    "title": "Unweighted shortest path",
    "level": 2,
    "concept": "BFS discovers vertices in increasing edge distance. Mark vertices when enqueuing to avoid repeated work.",
    "example": "distance({0:[1,2],1:[2]},0,2)==1",
    "task": "Return shortest edge distance from s to t, or -1.",
    "starter": "def distance(g,s,t):\n    pass",
    "hint": "BFS discovers vertices in increasing edge distance. Mark vertices when enqueuing to avoid repeated work.",
    "solution": "def distance(g,s,t):\n    from collections import deque\n    q=deque([(s,0)]); seen={s}\n    while q:\n        v,d=q.popleft()\n        if v==t: return d\n        for w in g.get(v,[]):\n            if w not in seen: seen.add(w); q.append((w,d+1))\n    return -1",
    "tests": "assert distance({0:[1,2],1:[2]},0,2)==1\nassert distance({},0,1)==-1\nassert distance({},0,0)==0",
    "question": "What is the key idea behind unweighted shortest path?",
    "options": [
      "Discard all intermediate state",
      "BFS discovers vertices in increasing edge distance. Mark vertices when enqueuing to avoid repeated work.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-topological-ordering",
    "track": "DSA",
    "title": "Topological ordering",
    "level": 3,
    "concept": "Kahn's algorithm removes zero-indegree vertices. Remaining vertices imply a directed cycle.",
    "example": "topo(3,[(0,1),(1,2)])==[0,1,2]",
    "task": "Return a topological ordering or None for a cycle; vertices are 0 through n-1.",
    "starter": "def topo(n,edges):\n    pass",
    "hint": "Kahn's algorithm removes zero-indegree vertices. Remaining vertices imply a directed cycle.",
    "solution": "def topo(n,edges):\n    from collections import deque\n    g=[[] for _ in range(n)]; deg=[0]*n\n    for u,v in edges: g[u].append(v); deg[v]+=1\n    q=deque(i for i,d in enumerate(deg) if d==0); out=[]\n    while q:\n        u=q.popleft(); out.append(u)\n        for v in g[u]:\n            deg[v]-=1\n            if deg[v]==0: q.append(v)\n    return out if len(out)==n else None",
    "tests": "assert topo(3,[(0,1),(1,2)])==[0,1,2]\nassert topo(2,[(0,1),(1,0)]) is None\nassert topo(0,[])==[]",
    "question": "What is the key idea behind topological ordering?",
    "options": [
      "Kahn's algorithm removes zero-indegree vertices. Remaining vertices imply a directed cycle.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-disjoint-set-union",
    "track": "DSA",
    "title": "Disjoint set union",
    "level": 3,
    "concept": "Path compression and union by size maintain connected groups efficiently across edge additions.",
    "example": "union_count(4,[(0,1),(1,2)])==2",
    "task": "Count groups after joining pairs of vertices.",
    "starter": "def union_count(n,edges):\n    pass",
    "hint": "Path compression and union by size maintain connected groups efficiently across edge additions.",
    "solution": "def union_count(n,edges):\n    p=list(range(n)); size=[1]*n\n    def root(x):\n        while p[x]!=x:\n            p[x]=p[p[x]]; x=p[x]\n        return x\n    count=n\n    for a,b in edges:\n        a,b=root(a),root(b)\n        if a==b: continue\n        if size[a]<size[b]: a,b=b,a\n        p[b]=a; size[a]+=size[b]; count-=1\n    return count",
    "tests": "assert union_count(4,[(0,1),(1,2)])==2\nassert union_count(2,[(0,1),(0,1)])==1\nassert union_count(0,[])==0",
    "question": "What is the key idea behind disjoint set union?",
    "options": [
      "Discard all intermediate state",
      "Path compression and union by size maintain connected groups efficiently across edge additions.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-grid-flood-fill",
    "track": "DSA",
    "title": "Grid flood fill",
    "level": 2,
    "concept": "Treat cells as graph vertices and visit four-directional neighbors matching the original color.",
    "example": "fill([[1,1],[0,1]],0,0,2)==[[2,2],[0,2]]",
    "task": "Return a copied grid with the connected region at r,c recolored.",
    "starter": "def fill(a,r,c,new):\n    pass",
    "hint": "Treat cells as graph vertices and visit four-directional neighbors matching the original color.",
    "solution": "def fill(a,r,c,new):\n    b=[row[:] for row in a]; old=b[r][c]\n    if old==new: return b\n    stack=[(r,c)]; b[r][c]=new\n    while stack:\n        x,y=stack.pop()\n        for i,j in [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]:\n            if 0<=i<len(b) and 0<=j<len(b[0]) and b[i][j]==old:\n                b[i][j]=new; stack.append((i,j))\n    return b",
    "tests": "assert fill([[1,1],[0,1]],0,0,2)==[[2,2],[0,2]]\nassert fill([[1]],0,0,1)==[[1]]\nassert fill([[1,0,1]],0,0,2)==[[2,0,1]]",
    "question": "What is the key idea behind grid flood fill?",
    "options": [
      "Treat cells as graph vertices and visit four-directional neighbors matching the original color.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-subset-enumeration",
    "track": "DSA",
    "title": "Subset enumeration",
    "level": 2,
    "concept": "Each element offers an include or exclude decision, doubling the number of subsets.",
    "example": "subsets([1,2])==[[],[1],[2],[1,2]]",
    "task": "Return all subsets of distinct input elements in iterative construction order.",
    "starter": "def subsets(a):\n    pass",
    "hint": "Each element offers an include or exclude decision, doubling the number of subsets.",
    "solution": "def subsets(a):\n    out=[[]]\n    for x in a: out += [s+[x] for s in out]\n    return out",
    "tests": "assert subsets([1,2])==[[],[1],[2],[1,2]]\nassert subsets([])==[[]]\nassert len(subsets([1,2,3]))==8",
    "question": "What is the key idea behind subset enumeration?",
    "options": [
      "Discard all intermediate state",
      "Each element offers an include or exclude decision, doubling the number of subsets.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-permutation-backtracking",
    "track": "DSA",
    "title": "Permutation backtracking",
    "level": 2,
    "concept": "Choose an unused item, recurse, then restore the choice. Distinct inputs produce n factorial outputs.",
    "example": "permutations([1,2])==[[1,2],[2,1]]",
    "task": "Generate all permutations of distinct values without itertools.",
    "starter": "def permutations(a):\n    pass",
    "hint": "Choose an unused item, recurse, then restore the choice. Distinct inputs produce n factorial outputs.",
    "solution": "def permutations(a):\n    if not a: return [[]]\n    out=[]\n    for i,x in enumerate(a):\n        for rest in permutations(a[:i]+a[i+1:]): out.append([x]+rest)\n    return out",
    "tests": "assert permutations([1,2])==[[1,2],[2,1]]\nassert permutations([])==[[]]\nassert len(permutations([1,2,3]))==6",
    "question": "What is the key idea behind permutation backtracking?",
    "options": [
      "Choose an unused item, recurse, then restore the choice. Distinct inputs produce n factorial outputs.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-coin-change-minimum",
    "track": "DSA",
    "title": "Coin change minimum",
    "level": 3,
    "concept": "For each amount, try every positive coin and extend a reachable smaller amount by one coin.",
    "example": "coins([1,3,4],6)==2",
    "task": "Return minimum number of coins for amount, or -1 if impossible.",
    "starter": "def coins(a,amount):\n    pass",
    "hint": "For each amount, try every positive coin and extend a reachable smaller amount by one coin.",
    "solution": "def coins(a,amount):\n    dp=[0]+[amount+1]*amount\n    for i in range(1,amount+1):\n        for c in a:\n            if c<=i: dp[i]=min(dp[i],dp[i-c]+1)\n    return dp[amount] if dp[amount]<=amount else -1",
    "tests": "assert coins([1,3,4],6)==2\nassert coins([2],3)==-1\nassert coins([],0)==0",
    "question": "What is the key idea behind coin change minimum?",
    "options": [
      "Discard all intermediate state",
      "For each amount, try every positive coin and extend a reachable smaller amount by one coin.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "DSA-longest-common-subsequence",
    "track": "DSA",
    "title": "Longest common subsequence",
    "level": 3,
    "concept": "Matching final characters extend a smaller solution; otherwise discard one final character and take the better result.",
    "example": "lcs('abcde','ace')==3",
    "task": "Return LCS length for two strings.",
    "starter": "def lcs(a,b):\n    pass",
    "hint": "Matching final characters extend a smaller solution; otherwise discard one final character and take the better result.",
    "solution": "def lcs(a,b):\n    dp=[0]*(len(b)+1)\n    for x in a:\n        prev=0\n        for j,y in enumerate(b,1):\n            old=dp[j]\n            dp[j]=prev+1 if x==y else max(dp[j],dp[j-1])\n            prev=old\n    return dp[-1]",
    "tests": "assert lcs('abcde','ace')==3\nassert lcs('','abc')==0\nassert lcs('abc','xyz')==0",
    "question": "What is the key idea behind longest common subsequence?",
    "options": [
      "Matching final characters extend a smaller solution; otherwise discard one final character and take the better result.",
      "Ignore boundary conditions",
      "Always sort the input first"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-zero-one-knapsack",
    "track": "DSA",
    "title": "Zero one knapsack",
    "level": 3,
    "concept": "Descending capacity updates prevent the same item from being reused in a one-dimensional DP.",
    "example": "knapsack([(2,3),(3,4)],5)==7",
    "task": "Maximize value within capacity using each positive-weight item at most once.",
    "starter": "def knapsack(items,cap):\n    pass",
    "hint": "Descending capacity updates prevent the same item from being reused in a one-dimensional DP.",
    "solution": "def knapsack(items,cap):\n    dp=[0]*(cap+1)\n    for w,v in items:\n        for c in range(cap,w-1,-1): dp[c]=max(dp[c],dp[c-w]+v)\n    return dp[cap]",
    "tests": "assert knapsack([(2,3),(3,4)],5)==7\nassert knapsack([(2,3)],4)==3\nassert knapsack([],5)==0",
    "question": "What is the key idea behind zero one knapsack?",
    "options": [
      "Discard all intermediate state",
      "Descending capacity updates prevent the same item from being reused in a one-dimensional DP.",
      "Always return the first input"
    ],
    "answer": 1,
    "packages": []
  }
];
export const batchTwoGuides = {
  "Digit extraction": {
    "why": "Repeated divmod separates the last decimal digit from the remaining integer.",
    "how": "Repeated divmod separates the last decimal digit from the remaining integer.",
    "steps": [
      "Return digits of a nonnegative integer in reverse order.",
      "if n==0: return [0]",
      "out=[]",
      "while n:",
      "n,d=divmod(n,10)",
      "out.append(d)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Greatest common divisor": {
    "why": "Euclid's algorithm preserves the GCD when replacing a,b with b,a%b.",
    "how": "Euclid's algorithm preserves the GCD when replacing a,b with b,a%b.",
    "steps": [
      "Find the nonnegative GCD of two integers.",
      "a,b=abs(a),abs(b)",
      "while b: a,b=b,a%b",
      "return a",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Least common multiple": {
    "why": "For nonzero integers, LCM times GCD equals the absolute product.",
    "how": "For nonzero integers, LCM times GCD equals the absolute product.",
    "steps": [
      "Compute LCM, returning zero when either input is zero.",
      "from math import gcd",
      "return abs(a//gcd(a,b)*b) if a and b else 0",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Prime factorization": {
    "why": "Divide out each factor repeatedly; after testing through the square root, a remaining number greater than one is prime.",
    "how": "Divide out each factor repeatedly; after testing through the square root, a remaining number greater than one is prime.",
    "steps": [
      "Return prime factors of a positive integer with multiplicity.",
      "out=[]",
      "d=2",
      "while d*d<=n:",
      "while n%d==0:",
      "out.append(d)",
      "n//=d",
      "d+=1",
      "if n>1: out.append(n)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Base conversion": {
    "why": "Repeated division by a base yields digits from least significant to most significant.",
    "how": "Repeated division by a base yields digits from least significant to most significant.",
    "steps": [
      "Convert a nonnegative integer to a string in base 2 through 10.",
      "if n==0: return '0'",
      "out=[]",
      "while n:",
      "n,r=divmod(n,base)",
      "out.append(str(r))",
      "return ''.join(reversed(out))",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Matrix transpose": {
    "why": "A transpose exchanges row and column indices. Rectangular matrices need not be square.",
    "how": "A transpose exchanges row and column indices. Rectangular matrices need not be square.",
    "steps": [
      "Transpose a rectangular matrix, returning lists.",
      "return [list(col) for col in zip(*a)]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Matrix multiplication": {
    "why": "Each output entry is a dot product of one left row and one right column.",
    "how": "Each output entry is a dot product of one left row and one right column.",
    "steps": [
      "Multiply compatible nonempty rectangular matrices.",
      "cols=list(zip(*b))",
      "return [[sum(x*y for x,y in zip(row,col)) for col in cols] for row in a]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Sparse vector dot product": {
    "why": "A sparse dictionary stores only nonzero coordinates. Iterate the smaller mapping and look up matching coordinates.",
    "how": "A sparse dictionary stores only nonzero coordinates. Iterate the smaller mapping and look up matching coordinates.",
    "steps": [
      "Compute a dot product of sparse vectors.",
      "if len(a)>len(b): a,b=b,a",
      "return sum(v*b.get(k,0) for k,v in a.items())",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Run-length decoding": {
    "why": "A run stores a value and repetition count. Decoding expands each run in order.",
    "how": "A run stores a value and repetition count. Decoding expands each run in order.",
    "steps": [
      "Decode character/count pairs into text.",
      "return ''.join(ch*n for ch,n in runs)",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Caesar rotation": {
    "why": "Modulo wraps alphabet positions into a fixed range. Nonalphabet characters can remain unchanged.",
    "how": "Modulo wraps alphabet positions into a fixed range. Nonalphabet characters can remain unchanged.",
    "steps": [
      "Rotate lowercase ASCII letters by k, preserving other characters.",
      "return ''.join(chr((ord(c)-97+k)%26+97) if 'a'<=c<='z' else c for c in s)",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Version tuple comparison": {
    "why": "Numeric components must be compared numerically, not lexicographically. Missing trailing components can represent zeros.",
    "how": "Numeric components must be compared numerically, not lexicographically. Missing trailing components can represent zeros.",
    "steps": [
      "Compare dotted nonnegative integer versions, returning -1,0,1.",
      "from itertools import zip_longest",
      "for x,y in zip_longest(map(int,a.split('.')),map(int,b.split('.')),fillvalue=0):",
      "if x!=y: return 1 if x>y else -1",
      "return 0",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Inventory reconciliation": {
    "why": "Aggregate signed quantity changes by key and remove zero balances after applying all changes.",
    "how": "Aggregate signed quantity changes by key and remove zero balances after applying all changes.",
    "steps": [
      "Return nonzero stock balances after applying signed transactions.",
      "out={}",
      "for item,delta in events: out[item]=out.get(item,0)+delta",
      "return {k:v for k,v in out.items() if v}",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Nested dictionary lookup": {
    "why": "A path is a sequence of keys. At each step verify that the current value is a mapping before descending.",
    "how": "A path is a sequence of keys. At each step verify that the current value is a mapping before descending.",
    "steps": [
      "Read a nested dictionary path, returning a default for missing keys.",
      "for key in path:",
      "if not isinstance(data,dict) or key not in data: return default",
      "data=data[key]",
      "return data",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Batch chunking": {
    "why": "Stepping by the chunk size gives nonoverlapping slices. The final slice may be shorter.",
    "how": "Stepping by the chunk size gives nonoverlapping slices. The final slice may be shorter.",
    "steps": [
      "Split a list into chunks of positive size k.",
      "return [a[i:i+k] for i in range(0,len(a),k)]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Round-robin iteration": {
    "why": "A queue of iterators lets each active iterator produce one item before returning to the back.",
    "how": "A queue of iterators lets each active iterator produce one item before returning to the back.",
    "steps": [
      "Interleave finite iterables fairly, skipping exhausted ones.",
      "from collections import deque",
      "q=deque(map(iter,items))",
      "out=[]",
      "while q:",
      "it=q.popleft()",
      "try: out.append(next(it))",
      "except StopIteration: continue",
      "q.append(it)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Selection sort": {
    "why": "Select the minimum of the unsorted suffix and swap it into the next output position. Time is quadratic.",
    "how": "Select the minimum of the unsorted suffix and swap it into the next output position. Time is quadratic.",
    "steps": [
      "Return a selection-sorted copy.",
      "b=list(a)",
      "for i in range(len(b)):",
      "j=min(range(i,len(b)),key=b.__getitem__)",
      "b[i],b[j]=b[j],b[i]",
      "return b",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Counting sort": {
    "why": "Count occurrences of bounded integer keys, then emit keys in order. Cost depends on the key range.",
    "how": "Count occurrences of bounded integer keys, then emit keys in order. Cost depends on the key range.",
    "steps": [
      "Sort integers in the range 0 through k using counts.",
      "counts=[0]*(k+1)",
      "for x in a: counts[x]+=1",
      "return [x for x,n in enumerate(counts) for _ in range(n)]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Merge sort": {
    "why": "Split into halves, sort recursively and merge with two cursors. Time is O(n log n).",
    "how": "Split into halves, sort recursively and merge with two cursors. Time is O(n log n).",
    "steps": [
      "Implement merge sort without built-in sorting.",
      "if len(a)<=1: return list(a)",
      "m=len(a)//2",
      "l,r=merge_sort(a[:m]),merge_sort(a[m:])",
      "i=j=0",
      "out=[]",
      "while i<len(l) and j<len(r):",
      "if l[i]<=r[j]: out.append(l[i]); i+=1",
      "else: out.append(r[j]); j+=1",
      "return out+l[i:]+r[j:]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Quickselect": {
    "why": "Partition around a pivot and recurse only into the partition containing the desired rank. Expected linear time with random pivots.",
    "how": "Partition around a pivot and recurse only into the partition containing the desired rank. Expected linear time with random pivots.",
    "steps": [
      "Return the kth smallest value, using zero-based k.",
      "import random",
      "p=random.choice(a)",
      "l=[x for x in a if x<p]",
      "e=[x for x in a if x==p]",
      "r=[x for x in a if x>p]",
      "if k<len(l): return select(l,k)",
      "if k<len(l)+len(e): return p",
      "return select(r,k-len(l)-len(e))",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Lower bound search": {
    "why": "Maintain a half-open interval containing the first index whose value is at least the target.",
    "how": "Maintain a half-open interval containing the first index whose value is at least the target.",
    "steps": [
      "Return the insertion index before equal values in a sorted list.",
      "lo,hi=0,len(a)",
      "while lo<hi:",
      "m=(lo+hi)//2",
      "if a[m]<x: lo=m+1",
      "else: hi=m",
      "return lo",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Rotated sorted search": {
    "why": "In a rotated array of distinct values, at least one half is sorted. Use its bounds to discard the impossible half.",
    "how": "In a rotated array of distinct values, at least one half is sorted. Use its bounds to discard the impossible half.",
    "steps": [
      "Find target index or -1 in a rotated sorted array of distinct integers.",
      "lo,hi=0,len(a)-1",
      "while lo<=hi:",
      "m=(lo+hi)//2",
      "if a[m]==x: return m",
      "if a[lo]<=a[m]:",
      "if a[lo]<=x<a[m]: hi=m-1",
      "else: lo=m+1",
      "else:",
      "if a[m]<x<=a[hi]: lo=m+1",
      "else: hi=m-1",
      "return -1",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Binary search on answer": {
    "why": "A monotonic feasibility predicate lets binary search find the smallest feasible candidate.",
    "how": "A monotonic feasibility predicate lets binary search find the smallest feasible candidate.",
    "steps": [
      "Find the integer floor square root of a nonnegative integer.",
      "lo,hi=0,n+1",
      "while lo+1<hi:",
      "m=(lo+hi)//2",
      "if m*m<=n: lo=m",
      "else: hi=m",
      "return lo",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Difference arrays": {
    "why": "A range addition changes only two boundaries in a difference array; a prefix scan reconstructs values.",
    "how": "A range addition changes only two boundaries in a difference array; a prefix scan reconstructs values.",
    "steps": [
      "Apply inclusive range increments to a zero array of length n.",
      "d=[0]*(n+1)",
      "for l,r,v in updates:",
      "d[l]+=v",
      "d[r+1]-=v",
      "from itertools import accumulate",
      "return list(accumulate(d[:-1]))",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Maximum subarray sum": {
    "why": "Kadane's invariant tracks the best sum ending at the current position, either extending or starting fresh.",
    "how": "Kadane's invariant tracks the best sum ending at the current position, either extending or starting fresh.",
    "steps": [
      "Find the maximum sum of a nonempty contiguous subarray.",
      "best=ending=a[0]",
      "for x in a[1:]:",
      "ending=max(x,ending+x)",
      "best=max(best,ending)",
      "return best",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Product except self": {
    "why": "Multiply prefix and suffix products to exclude the current position without division.",
    "how": "Multiply prefix and suffix products to exclude the current position without division.",
    "steps": [
      "Return products of all other elements for every index.",
      "out=[1]*len(a)",
      "p=1",
      "for i,x in enumerate(a):",
      "out[i]=p",
      "p*=x",
      "p=1",
      "for i in range(len(a)-1,-1,-1):",
      "out[i]*=p",
      "p*=a[i]",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Majority vote": {
    "why": "Boyer-Moore cancels unequal pairs. If a strict majority exists, its candidate survives; verify it in a second pass.",
    "how": "Boyer-Moore cancels unequal pairs. If a strict majority exists, its candidate survives; verify it in a second pass.",
    "steps": [
      "Return the strict majority integer or None.",
      "candidate=None",
      "count=0",
      "for x in a:",
      "if count==0: candidate=x",
      "count+=1 if x==candidate else -1",
      "return candidate if a.count(candidate)>len(a)//2 else None",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Dutch national flag": {
    "why": "Maintain regions for zeros, ones and twos. A swap from the unknown right region must be examined again.",
    "how": "Maintain regions for zeros, ones and twos. A swap from the unknown right region must be examined again.",
    "steps": [
      "Sort a list containing only 0,1,2 in one partition pass.",
      "b=list(a)",
      "l=i=0",
      "r=len(b)-1",
      "while i<=r:",
      "if b[i]==0:",
      "b[l],b[i]=b[i],b[l]",
      "l+=1; i+=1",
      "elif b[i]==2:",
      "b[r],b[i]=b[i],b[r]",
      "r-=1",
      "else: i+=1",
      "return b",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Next greater element": {
    "why": "A decreasing stack holds indices waiting for a strictly greater value. Each index is pushed and popped at most once.",
    "how": "A decreasing stack holds indices waiting for a strictly greater value. Each index is pushed and popped at most once.",
    "steps": [
      "Return the next strictly greater value to the right, or -1.",
      "out=[-1]*len(a)",
      "stack=[]",
      "for i,x in enumerate(a):",
      "while stack and a[stack[-1]]<x: out[stack.pop()]=x",
      "stack.append(i)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Stock span": {
    "why": "A decreasing stack of indices locates the previous strictly higher price, allowing spans to skip lower prices.",
    "how": "A decreasing stack of indices locates the previous strictly higher price, allowing spans to skip lower prices.",
    "steps": [
      "Return consecutive days ending today with price at most today's price.",
      "stack=[]",
      "out=[]",
      "for i,x in enumerate(a):",
      "while stack and a[stack[-1]]<=x: stack.pop()",
      "out.append(i-stack[-1] if stack else i+1)",
      "stack.append(i)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Postfix expression evaluation": {
    "why": "A stack stores operands; operators pop the right operand first and then the left.",
    "how": "A stack stores operands; operators pop the right operand first and then the left.",
    "steps": [
      "Evaluate valid postfix tokens with integer +,-,* operators.",
      "import operator",
      "ops={'+':operator.add,'-':operator.sub,'*':operator.mul}",
      "s=[]",
      "for t in tokens:",
      "if t in ops:",
      "b,a=s.pop(),s.pop()",
      "s.append(ops[t](a,b))",
      "else: s.append(int(t))",
      "return s[0]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Circular queue simulation": {
    "why": "A fixed array and modular head index implement a queue without shifting elements.",
    "how": "A fixed array and modular head index implement a queue without shifting elements.",
    "steps": [
      "Process enqueue integers and None dequeue operations, ignoring enqueue when full and returning None for empty dequeue.",
      "a=[None]*cap",
      "head=size=0",
      "out=[]",
      "for x in ops:",
      "if x is None:",
      "if size:",
      "out.append(a[head]); head=(head+1)%cap; size-=1",
      "else: out.append(None)",
      "elif size<cap:",
      "a[(head+size)%cap]=x; size+=1",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Sliding window maximum": {
    "why": "A monotonic deque keeps candidate indices in decreasing value order and removes expired indices from the front.",
    "how": "A monotonic deque keeps candidate indices in decreasing value order and removes expired indices from the front.",
    "steps": [
      "Return maxima of all windows of valid positive width k.",
      "from collections import deque",
      "q=deque()",
      "out=[]",
      "for i,x in enumerate(a):",
      "while q and q[0]<=i-k: q.popleft()",
      "while q and a[q[-1]]<=x: q.pop()",
      "q.append(i)",
      "if i>=k-1: out.append(a[q[0]])",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Longest unique substring": {
    "why": "Track last seen indices and move the left boundary past duplicates without moving it backward.",
    "how": "Track last seen indices and move the left boundary past duplicates without moving it backward.",
    "steps": [
      "Return the length of the longest substring without repeated characters.",
      "last={}",
      "l=best=0",
      "for r,c in enumerate(s):",
      "l=max(l,last.get(c,-1)+1)",
      "last[c]=r",
      "best=max(best,r-l+1)",
      "return best",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Subarray sum counts": {
    "why": "A prefix sum difference equals a subarray sum. Count prior prefixes equal to current prefix minus target.",
    "how": "A prefix sum difference equals a subarray sum. Count prior prefixes equal to current prefix minus target.",
    "steps": [
      "Count contiguous subarrays summing to k, including negative values.",
      "seen={0:1}",
      "p=out=0",
      "for x in a:",
      "p+=x",
      "out+=seen.get(p-k,0)",
      "seen[p]=seen.get(p,0)+1",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Linked list cycle detection": {
    "why": "A slow pointer advances one step and a fast pointer two; a cycle forces them to meet.",
    "how": "A slow pointer advances one step and a fast pointer two; a cycle forces them to meet.",
    "steps": [
      "Given next-index links with -1 as end, detect a cycle reachable from index zero.",
      "if not links: return False",
      "s=f=0",
      "while f!=-1 and links[f]!=-1:",
      "s=links[s]",
      "f=links[links[f]]",
      "if s==f: return True",
      "return False",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Linked list middle": {
    "why": "Fast and slow pointers find the middle without first counting nodes.",
    "how": "Fast and slow pointers find the middle without first counting nodes.",
    "steps": [
      "Return the middle index of an acyclic next-index list starting at zero, choosing the second middle.",
      "if not links: return -1",
      "s=f=0",
      "while f!=-1 and links[f]!=-1:",
      "s=links[s]",
      "f=links[links[f]]",
      "return s",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Tree inorder traversal": {
    "why": "Inorder visits left subtree, root, then right subtree. For a BST it yields sorted keys.",
    "how": "Inorder visits left subtree, root, then right subtree. For a BST it yields sorted keys.",
    "steps": [
      "Traverse a tree represented by (value,left,right) tuples or None.",
      "if t is None: return []",
      "v,l,r=t",
      "return inorder(l)+[v]+inorder(r)",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Tree level order": {
    "why": "Breadth-first traversal processes the current queue length as one level before moving deeper.",
    "how": "Breadth-first traversal processes the current queue length as one level before moving deeper.",
    "steps": [
      "Return tree values grouped by depth using tuple nodes.",
      "from collections import deque",
      "if t is None: return []",
      "q=deque([t]); out=[]",
      "while q:",
      "row=[]",
      "for _ in range(len(q)):",
      "v,l,r=q.popleft(); row.append(v)",
      "if l is not None: q.append(l)",
      "if r is not None: q.append(r)",
      "out.append(row)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Validate binary search tree": {
    "why": "Every node must satisfy bounds inherited from all ancestors, not just its parent.",
    "how": "Every node must satisfy bounds inherited from all ancestors, not just its parent.",
    "steps": [
      "Validate a strict BST represented by tuple nodes.",
      "if t is None: return True",
      "v,l,r=t",
      "return lo<v<hi and valid(l,lo,v) and valid(r,v,hi)",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Lowest common ancestor in BST": {
    "why": "If both keys are smaller or larger than the root, descend that side; otherwise the root separates them.",
    "how": "If both keys are smaller or larger than the root, descend that side; otherwise the root separates them.",
    "steps": [
      "Find the LCA value for two existing keys in a strict BST.",
      "while t is not None:",
      "v,l,r=t",
      "if max(a,b)<v: t=l",
      "elif min(a,b)>v: t=r",
      "else: return v",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Graph connected components": {
    "why": "Start a traversal from each unvisited vertex; each traversal identifies one connected component of an undirected graph.",
    "how": "Start a traversal from each unvisited vertex; each traversal identifies one connected component of an undirected graph.",
    "steps": [
      "Count connected components in an adjacency dictionary containing all vertices.",
      "seen=set(); count=0",
      "for v in g:",
      "if v in seen: continue",
      "count+=1; stack=[v]; seen.add(v)",
      "while stack:",
      "for w in g[stack.pop()]:",
      "if w not in seen: seen.add(w); stack.append(w)",
      "return count",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Unweighted shortest path": {
    "why": "BFS discovers vertices in increasing edge distance. Mark vertices when enqueuing to avoid repeated work.",
    "how": "BFS discovers vertices in increasing edge distance. Mark vertices when enqueuing to avoid repeated work.",
    "steps": [
      "Return shortest edge distance from s to t, or -1.",
      "from collections import deque",
      "q=deque([(s,0)]); seen={s}",
      "while q:",
      "v,d=q.popleft()",
      "if v==t: return d",
      "for w in g.get(v,[]):",
      "if w not in seen: seen.add(w); q.append((w,d+1))",
      "return -1",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Topological ordering": {
    "why": "Kahn's algorithm removes zero-indegree vertices. Remaining vertices imply a directed cycle.",
    "how": "Kahn's algorithm removes zero-indegree vertices. Remaining vertices imply a directed cycle.",
    "steps": [
      "Return a topological ordering or None for a cycle; vertices are 0 through n-1.",
      "from collections import deque",
      "g=[[] for _ in range(n)]; deg=[0]*n",
      "for u,v in edges: g[u].append(v); deg[v]+=1",
      "q=deque(i for i,d in enumerate(deg) if d==0); out=[]",
      "while q:",
      "u=q.popleft(); out.append(u)",
      "for v in g[u]:",
      "deg[v]-=1",
      "if deg[v]==0: q.append(v)",
      "return out if len(out)==n else None",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Disjoint set union": {
    "why": "Path compression and union by size maintain connected groups efficiently across edge additions.",
    "how": "Path compression and union by size maintain connected groups efficiently across edge additions.",
    "steps": [
      "Count groups after joining pairs of vertices.",
      "p=list(range(n)); size=[1]*n",
      "def root(x):",
      "while p[x]!=x:",
      "p[x]=p[p[x]]; x=p[x]",
      "return x",
      "count=n",
      "for a,b in edges:",
      "a,b=root(a),root(b)",
      "if a==b: continue",
      "if size[a]<size[b]: a,b=b,a",
      "p[b]=a; size[a]+=size[b]; count-=1",
      "return count",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Grid flood fill": {
    "why": "Treat cells as graph vertices and visit four-directional neighbors matching the original color.",
    "how": "Treat cells as graph vertices and visit four-directional neighbors matching the original color.",
    "steps": [
      "Return a copied grid with the connected region at r,c recolored.",
      "b=[row[:] for row in a]; old=b[r][c]",
      "if old==new: return b",
      "stack=[(r,c)]; b[r][c]=new",
      "while stack:",
      "x,y=stack.pop()",
      "for i,j in [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]:",
      "if 0<=i<len(b) and 0<=j<len(b[0]) and b[i][j]==old:",
      "b[i][j]=new; stack.append((i,j))",
      "return b",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Subset enumeration": {
    "why": "Each element offers an include or exclude decision, doubling the number of subsets.",
    "how": "Each element offers an include or exclude decision, doubling the number of subsets.",
    "steps": [
      "Return all subsets of distinct input elements in iterative construction order.",
      "out=[[]]",
      "for x in a: out += [s+[x] for s in out]",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Permutation backtracking": {
    "why": "Choose an unused item, recurse, then restore the choice. Distinct inputs produce n factorial outputs.",
    "how": "Choose an unused item, recurse, then restore the choice. Distinct inputs produce n factorial outputs.",
    "steps": [
      "Generate all permutations of distinct values without itertools.",
      "if not a: return [[]]",
      "out=[]",
      "for i,x in enumerate(a):",
      "for rest in permutations(a[:i]+a[i+1:]): out.append([x]+rest)",
      "return out",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Coin change minimum": {
    "why": "For each amount, try every positive coin and extend a reachable smaller amount by one coin.",
    "how": "For each amount, try every positive coin and extend a reachable smaller amount by one coin.",
    "steps": [
      "Return minimum number of coins for amount, or -1 if impossible.",
      "dp=[0]+[amount+1]*amount",
      "for i in range(1,amount+1):",
      "for c in a:",
      "if c<=i: dp[i]=min(dp[i],dp[i-c]+1)",
      "return dp[amount] if dp[amount]<=amount else -1",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Longest common subsequence": {
    "why": "Matching final characters extend a smaller solution; otherwise discard one final character and take the better result.",
    "how": "Matching final characters extend a smaller solution; otherwise discard one final character and take the better result.",
    "steps": [
      "Return LCS length for two strings.",
      "dp=[0]*(len(b)+1)",
      "for x in a:",
      "prev=0",
      "for j,y in enumerate(b,1):",
      "old=dp[j]",
      "dp[j]=prev+1 if x==y else max(dp[j],dp[j-1])",
      "prev=old",
      "return dp[-1]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  },
  "Zero one knapsack": {
    "why": "Descending capacity updates prevent the same item from being reused in a one-dimensional DP.",
    "how": "Descending capacity updates prevent the same item from being reused in a one-dimensional DP.",
    "steps": [
      "Maximize value within capacity using each positive-weight item at most once.",
      "dp=[0]*(cap+1)",
      "for w,v in items:",
      "for c in range(cap,w-1,-1): dp[c]=max(dp[c],dp[c-w]+v)",
      "return dp[cap]",
      "Trace the supplied examples and check empty or boundary inputs where allowed."
    ]
  }
};
