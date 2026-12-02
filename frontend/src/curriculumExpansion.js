export const expandedLessons=[
  {
    "id": "Python-integer-division-and-remainder",
    "track": "Python",
    "level": 1,
    "title": "Integer division and remainder",
    "concept": "Floor division gives the quotient rounded toward negative infinity; modulo gives the remainder with the divisor's sign. The identity a == (a//b)*b+a%b holds for nonzero integer b.",
    "example": "125 // 60, 125 % 60",
    "task": "Convert nonnegative seconds to minutes and remaining seconds.",
    "starter": "def split_time(seconds):\n    pass",
    "hint": "125 = 2*60+5; quotient 2, remainder 5.",
    "solution": "def split_time(seconds):\n    return divmod(seconds,60)",
    "tests": "assert split_time(125)==(2,5)\nassert split_time(0)==(0,0)\nassert split_time(60)==(1,0)",
    "question": "Why use modulo?",
    "options": [
      "To obtain the remainder",
      "To round upward",
      "To multiply"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-boolean-short-circuit",
    "track": "Python",
    "level": 1,
    "title": "Boolean short circuit",
    "concept": "and evaluates the right operand only when the left is truthy; or evaluates it only when the left is falsy. They return operands, not necessarily bool values.",
    "example": "bool([]), 0 or 7",
    "task": "Safely check whether a list begins with a positive number.",
    "starter": "def starts_positive(a):\n    pass",
    "hint": "Empty list → false → skip indexing.",
    "solution": "def starts_positive(a):\n    return bool(a) and a[0]>0",
    "tests": "assert starts_positive([]) is False\nassert starts_positive([3]) is True\nassert starts_positive([-1,5]) is False",
    "question": "Why check the list first?",
    "options": [
      "Avoid indexing an empty list",
      "Sort it",
      "Copy it"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-slice-boundaries",
    "track": "Python",
    "level": 1,
    "title": "Slice boundaries",
    "concept": "A slice includes its start and excludes its stop. Negative indexes count from the end; slicing clips out-of-range boundaries instead of raising IndexError.",
    "example": "[1,2,3,4][1:3]",
    "task": "Return the last k elements; k is nonnegative.",
    "starter": "def tail(a,k):\n    pass",
    "hint": "k=2 → start=-2 → last two values.",
    "solution": "def tail(a,k):\n    return a[-k:] if k else []",
    "tests": "assert tail([1,2,3],2)==[2,3]\nassert tail([1],0)==[]\nassert tail([1],5)==[1]",
    "question": "Why handle k=0 separately?",
    "options": [
      "-0 equals 0, so a[-0:] returns everything",
      "Zero is invalid",
      "Slices mutate lists"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-accumulator-patterns",
    "track": "Python",
    "level": 1,
    "title": "Accumulator patterns",
    "concept": "An accumulator stores a summary of values already visited. Choose the identity and update rule before writing the loop. Multiplication starts at one, addition at zero.",
    "example": "total=0\nfor x in [2,3]: total+=x",
    "task": "Multiply all integers in a list; empty product is one.",
    "starter": "def product(a):\n    pass",
    "hint": "1 → 2 → 6 → 24.",
    "solution": "def product(a):\n    result=1\n    for x in a:\n        result*=x\n    return result",
    "tests": "assert product([2,3,4])==24\nassert product([])==1\nassert product([0,5])==0",
    "question": "What is the identity for multiplication?",
    "options": [
      "1",
      "0",
      "-1"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-early-return-and-search",
    "track": "Python",
    "level": 1,
    "title": "Early return and search",
    "concept": "A return ends the entire function immediately. In a search, return when a match is found; put the not-found result after the loop so all candidates can be checked.",
    "example": "def first(a):\n    for x in a:\n        if x>0: return x\n    return None",
    "task": "Return the index of the first negative value, or -1.",
    "starter": "def first_negative(a):\n    pass",
    "hint": "Check index 0, then 1, then match at 2.",
    "solution": "def first_negative(a):\n    for i,x in enumerate(a):\n        if x<0: return i\n    return -1",
    "tests": "assert first_negative([2,0,-3,-4])==2\nassert first_negative([])==-1\nassert first_negative([1,2])==-1",
    "question": "Where does the not-found return belong?",
    "options": [
      "After the loop",
      "Inside the first iteration",
      "Before the loop"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-grouping-records",
    "track": "Python",
    "level": 2,
    "title": "Grouping records",
    "concept": "A dictionary can map a key to a collection of records. setdefault creates the initial list only for missing keys; appending preserves input order within each group.",
    "example": "d={}\nd.setdefault('a',[]).append(3)",
    "task": "Group words by their first character; ignore empty strings.",
    "starter": "def group_words(words):\n    pass",
    "hint": "ant creates a; ape appends to a; bat creates b.",
    "solution": "def group_words(words):\n    d={}\n    for w in words:\n        if w: d.setdefault(w[0],[]).append(w)\n    return d",
    "tests": "assert group_words(['ant','ape','bat',''])=={'a':['ant','ape'],'b':['bat']}\nassert group_words([])=={}",
    "question": "What does each dictionary value represent?",
    "options": [
      "A list of matching words",
      "A single index",
      "A boolean"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-stable-sorting",
    "track": "Python",
    "level": 2,
    "title": "Stable sorting",
    "concept": "Python sorting is stable: records with equal keys retain their original relative order. A key function computes the comparison value without changing the records.",
    "example": "sorted(['bb','a','cc'],key=len)",
    "task": "Sort words by length while preserving tie order.",
    "starter": "def by_length(words):\n    pass",
    "hint": "Length keys 2,1,2 → order 1,0,2.",
    "solution": "def by_length(words):\n    return sorted(words,key=len)",
    "tests": "assert by_length(['bb','a','cc'])==['a','bb','cc']\nassert by_length([])==[]",
    "question": "What happens to equal-length words?",
    "options": [
      "Their relative order stays unchanged",
      "They reverse",
      "They disappear"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-counter-multiset",
    "track": "Python",
    "level": 2,
    "title": "Counter multiset",
    "concept": "A multiset tracks multiplicities rather than just membership. collections.Counter supports counting and comparisons; equality checks both elements and counts.",
    "example": "from collections import Counter\nCounter('aba')",
    "task": "Determine whether two strings contain exactly the same character counts.",
    "starter": "def same_counts(a,b):\n    pass",
    "hint": "aab and aba both have a:2, b:1.",
    "solution": "def same_counts(a,b):\n    from collections import Counter\n    return Counter(a)==Counter(b)",
    "tests": "assert same_counts('aab','aba')\nassert not same_counts('ab','abb')\nassert same_counts('','')",
    "question": "Why is a set insufficient?",
    "options": [
      "It loses repeated counts",
      "It cannot store strings",
      "It sorts characters"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-deque-operations",
    "track": "Python",
    "level": 2,
    "title": "Deque operations",
    "concept": "A deque supports efficient insertion and removal at both ends. A list pop(0) shifts remaining elements, while deque popleft avoids that linear shift.",
    "example": "from collections import deque\nq=deque([1,2]); q.popleft()",
    "task": "Return items in FIFO order using a deque.",
    "starter": "def fifo(a):\n    pass",
    "hint": "Queue [3,1,2] → remove 3 → 1 → 2.",
    "solution": "def fifo(a):\n    from collections import deque\n    q=deque(a)\n    result=[]\n    while q: result.append(q.popleft())\n    return result",
    "tests": "assert fifo([3,1,2])==[3,1,2]\nassert fifo([])==[]",
    "question": "Which operation removes the oldest item?",
    "options": [
      "popleft",
      "pop",
      "appendleft"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-function-composition",
    "track": "Python",
    "level": 3,
    "title": "Function composition",
    "concept": "Composition passes the output of one function into another. Returning a closure lets the composed callable retain both functions without global state.",
    "example": "def compose(f,g):\n    return lambda x:f(g(x))",
    "task": "Return a function that applies g then f.",
    "starter": "def compose(f,g):\n    pass",
    "hint": "3 → g gives 6 → f gives 7.",
    "solution": "def compose(f,g):\n    return lambda x:f(g(x))",
    "tests": "assert compose(lambda x:x+1,lambda x:x*2)(3)==7\nassert compose(str,abs)(-4)=='4'",
    "question": "Which function runs first?",
    "options": [
      "g",
      "f",
      "Neither"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-linear-search",
    "track": "DSA",
    "level": 1,
    "title": "Linear search",
    "concept": "Linear search checks candidates in sequence and works without sorted input. Worst-case time is O(n), with constant auxiliary space for a simple index search.",
    "example": "for i,x in enumerate([4,2,7]):\n    if x==7: print(i)",
    "task": "Return first matching index or -1.",
    "starter": "def find(a,t):\n    pass",
    "hint": "Inspect 4, 2, then 7.",
    "solution": "def find(a,t):\n    for i,x in enumerate(a):\n        if x==t: return i\n    return -1",
    "tests": "assert find([4,2,7],7)==2\nassert find([],1)==-1\nassert find([2,2],2)==0",
    "question": "Worst-case time?",
    "options": [
      "O(n)",
      "O(1)",
      "O(log n)"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-prefix-range-queries",
    "track": "DSA",
    "level": 2,
    "title": "Prefix range queries",
    "concept": "A prefix array stores cumulative sums with a leading zero. Subtracting two prefix values gives a half-open range sum in constant time after linear preprocessing.",
    "example": "p=[0,2,5,9]\np[3]-p[1] # 7",
    "task": "Return sums for half-open index pairs.",
    "starter": "def range_sums(a,queries):\n    pass",
    "hint": "Prefix [0,2,5,9]; 9-2=7.",
    "solution": "def range_sums(a,queries):\n    p=[0]\n    for x in a: p.append(p[-1]+x)\n    return [p[r]-p[l] for l,r in queries]",
    "tests": "assert range_sums([2,3,4],[(1,3),(0,0),(0,3)])==[7,0,9]\nassert range_sums([],[(0,0)])==[0]",
    "question": "Why include a leading zero?",
    "options": [
      "Handle ranges beginning at zero uniformly",
      "Sort input",
      "Avoid subtraction"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-merge-sorted-arrays",
    "track": "DSA",
    "level": 2,
    "title": "Merge sorted arrays",
    "concept": "Two sorted sequences can be merged by comparing their current heads. Each step consumes one element; append the unconsumed suffix when one side is exhausted.",
    "example": "# [1,4] and [2,3] -> [1,2,3,4]",
    "task": "Merge two sorted lists without sorting the combined list.",
    "starter": "def merge(a,b):\n    pass",
    "hint": "Take 1,2,3; append 4.",
    "solution": "def merge(a,b):\n    i=j=0\n    out=[]\n    while i<len(a) and j<len(b):\n        if a[i]<=b[j]:\n            out.append(a[i]); i+=1\n        else:\n            out.append(b[j]); j+=1\n    return out+a[i:]+b[j:]",
    "tests": "assert merge([1,4],[2,3])==[1,2,3,4]\nassert merge([],[1])==[1]\nassert merge([2],[2])==[2,2]",
    "question": "Time complexity?",
    "options": [
      "O(n+m)",
      "O(n*m)",
      "O(1)"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-interval-merging",
    "track": "DSA",
    "level": 2,
    "title": "Interval merging",
    "concept": "Sort intervals by start. Maintain a merged output; overlap exists when the next start is no greater than the previous end for closed intervals.",
    "example": "# (1,4),(3,6) -> (1,6)",
    "task": "Merge overlapping closed intervals.",
    "starter": "def merge_intervals(a):\n    pass",
    "hint": "Sort; merge 1–4 with 3–6; append 8–9.",
    "solution": "def merge_intervals(a):\n    out=[]\n    for l,r in sorted(a):\n        if out and l<=out[-1][1]: out[-1]=(out[-1][0],max(r,out[-1][1]))\n        else: out.append((l,r))\n    return out",
    "tests": "assert merge_intervals([(3,6),(1,4),(8,9)])==[(1,6),(8,9)]\nassert merge_intervals([])==[]\nassert merge_intervals([(1,2),(2,3)])==[(1,3)]",
    "question": "Why sort first?",
    "options": [
      "Overlaps become adjacent candidates",
      "It removes duplicates",
      "It makes every interval equal"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "DSA-binary-tree-height",
    "track": "DSA",
    "level": 3,
    "title": "Binary tree height",
    "concept": "Tree height can be defined as the number of nodes on the longest root-to-leaf path. Recursively compute both child heights and add one; empty tree height is zero.",
    "example": "# node represented as (value,left,right)",
    "task": "Compute node-count height of a nested tuple tree.",
    "starter": "def height(root):\n    pass",
    "hint": "Empty children → 0; leaf → 1; parent → 2.",
    "solution": "def height(root):\n    if root is None: return 0\n    return 1+max(height(root[1]),height(root[2]))",
    "tests": "assert height(None)==0\nassert height((1,None,None))==1\nassert height((1,(2,None,None),None))==2",
    "question": "What is the base case?",
    "options": [
      "Empty tree returns zero",
      "Leaf returns zero",
      "Root returns infinity"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-http-method-semantics",
    "track": "FastAPI",
    "level": 1,
    "title": "HTTP method semantics",
    "concept": "GET retrieves a representation without intended state mutation; POST commonly submits or creates; PUT replaces a target representation; DELETE removes it. Idempotence concerns intended server effects, not identical response bodies.",
    "example": "# GET /songs/1 retrieves; DELETE /songs/1 removes",
    "task": "Classify whether a method is defined as idempotent among GET POST PUT DELETE PATCH.",
    "starter": "def idempotent(method):\n    pass",
    "hint": "Repeated PUT of same representation has same intended effect.",
    "solution": "def idempotent(method):\n    return method.upper() in {'GET','PUT','DELETE'}",
    "tests": "assert idempotent('GET')\nassert idempotent('delete')\nassert not idempotent('POST')\nassert not idempotent('PATCH')",
    "question": "Which is defined as idempotent?",
    "options": [
      "PUT",
      "POST",
      "PATCH"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-offset-pagination-metadata",
    "track": "FastAPI",
    "level": 2,
    "title": "Offset pagination metadata",
    "concept": "Pagination needs a bounded page size and deterministic ordering. Offset equals (page-1)*size for one-based pages; total pages uses ceiling division.",
    "example": "# total=21,size=10 -> 3 pages",
    "task": "Return offset and total pages for positive page and size.",
    "starter": "def page_info(total,page,size):\n    pass",
    "hint": "Page 2 starts at offset 10; 21 records need 3 pages.",
    "solution": "def page_info(total,page,size):\n    return ((page-1)*size,(total+size-1)//size)",
    "tests": "assert page_info(21,2,10)==(10,3)\nassert page_info(0,1,10)==(0,0)\nassert page_info(20,1,10)==(0,2)",
    "question": "Why require stable ordering?",
    "options": [
      "Avoid arbitrary page membership",
      "Encrypt records",
      "Reduce total count"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-ownership-authorization",
    "track": "FastAPI",
    "level": 2,
    "title": "Ownership authorization",
    "concept": "Authentication identifies the caller; authorization decides whether that caller may perform an action. Object ownership must be checked server-side even when the request has a valid token.",
    "example": "# owner_id comes from stored record, not request body",
    "task": "Allow access for the owner or an administrator.",
    "starter": "def can_edit(user,owner,is_admin):\n    pass",
    "hint": "Caller 1, owner 2, not admin → deny.",
    "solution": "def can_edit(user,owner,is_admin):\n    return bool(is_admin or user==owner)",
    "tests": "assert can_edit(1,1,False)\nassert not can_edit(1,2,False)\nassert can_edit(1,2,True)",
    "question": "Where should ownership come from?",
    "options": [
      "Trusted stored record",
      "Client-supplied owner field",
      "URL text alone"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-mean-absolute-error",
    "track": "AI/ML",
    "level": 1,
    "title": "Mean absolute error",
    "concept": "MAE averages absolute prediction errors. It uses the same units as the target and weights errors linearly. Compare paired observations and predictions of equal nonzero length.",
    "example": "# actual [2,5], predicted [3,3] -> 1.5",
    "task": "Compute MAE for equal nonempty lists.",
    "starter": "def mae(y,p):\n    pass",
    "hint": "Absolute errors 1 and 2; average 1.5.",
    "solution": "def mae(y,p):\n    return sum(abs(a-b) for a,b in zip(y,p))/len(y)",
    "tests": "assert mae([2,5],[3,3])==1.5\nassert mae([1],[1])==0",
    "question": "What units does MAE use?",
    "options": [
      "Target units",
      "Squared target units",
      "No units always"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-precision-and-recall-tradeoff",
    "track": "AI/ML",
    "level": 2,
    "title": "Precision and recall tradeoff",
    "concept": "Precision measures the fraction of predicted positives that are correct; recall measures the fraction of actual positives detected. A threshold can change both. Define zero-denominator behavior explicitly.",
    "example": "# TP=3 FP=1 FN=2 -> precision .75 recall .6",
    "task": "Return precision and recall, using zero for undefined ratios.",
    "starter": "def scores(tp,fp,fn):\n    pass",
    "hint": "3/4 precision; 3/5 recall.",
    "solution": "def scores(tp,fp,fn):\n    return (tp/(tp+fp) if tp+fp else 0,tp/(tp+fn) if tp+fn else 0)",
    "tests": "assert scores(3,1,2)==(.75,.6)\nassert scores(0,0,0)==(0,0)",
    "question": "Which denominator belongs to recall?",
    "options": [
      "TP + FN",
      "TP + FP",
      "FP + FN"
    ],
    "answer": 0,
    "packages": []
  }
];
export const expandedGuides={
  "Integer division and remainder": {
    "why": "Floor division gives the quotient rounded toward negative infinity; modulo gives the remainder with the divisor's sign. The identity a == (a//b)*b+a%b holds for nonzero integer b.",
    "how": "Convert nonnegative seconds to minutes and remaining seconds. Plan the input and output, then trace the example before coding.",
    "steps": [
      "125 = 2*60+5; quotient 2, remainder 5.",
      "Check the expected result against the task."
    ]
  },
  "Boolean short circuit": {
    "why": "and evaluates the right operand only when the left is truthy; or evaluates it only when the left is falsy. They return operands, not necessarily bool values.",
    "how": "Safely check whether a list begins with a positive number. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Empty list",
      "false",
      "skip indexing."
    ]
  },
  "Slice boundaries": {
    "why": "A slice includes its start and excludes its stop. Negative indexes count from the end; slicing clips out-of-range boundaries instead of raising IndexError.",
    "how": "Return the last k elements; k is nonnegative. Plan the input and output, then trace the example before coding.",
    "steps": [
      "k=2",
      "start=-2",
      "last two values."
    ]
  },
  "Accumulator patterns": {
    "why": "An accumulator stores a summary of values already visited. Choose the identity and update rule before writing the loop. Multiplication starts at one, addition at zero.",
    "how": "Multiply all integers in a list; empty product is one. Plan the input and output, then trace the example before coding.",
    "steps": [
      "1",
      "2",
      "6",
      "24."
    ]
  },
  "Early return and search": {
    "why": "A return ends the entire function immediately. In a search, return when a match is found; put the not-found result after the loop so all candidates can be checked.",
    "how": "Return the index of the first negative value, or -1. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Check index 0, then 1, then match at 2.",
      "Check the expected result against the task."
    ]
  },
  "Grouping records": {
    "why": "A dictionary can map a key to a collection of records. setdefault creates the initial list only for missing keys; appending preserves input order within each group.",
    "how": "Group words by their first character; ignore empty strings. Plan the input and output, then trace the example before coding.",
    "steps": [
      "ant creates a; ape appends to a; bat creates b.",
      "Check the expected result against the task."
    ]
  },
  "Stable sorting": {
    "why": "Python sorting is stable: records with equal keys retain their original relative order. A key function computes the comparison value without changing the records.",
    "how": "Sort words by length while preserving tie order. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Length keys 2,1,2",
      "order 1,0,2."
    ]
  },
  "Counter multiset": {
    "why": "A multiset tracks multiplicities rather than just membership. collections.Counter supports counting and comparisons; equality checks both elements and counts.",
    "how": "Determine whether two strings contain exactly the same character counts. Plan the input and output, then trace the example before coding.",
    "steps": [
      "aab and aba both have a:2, b:1.",
      "Check the expected result against the task."
    ]
  },
  "Deque operations": {
    "why": "A deque supports efficient insertion and removal at both ends. A list pop(0) shifts remaining elements, while deque popleft avoids that linear shift.",
    "how": "Return items in FIFO order using a deque. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Queue [3,1,2]",
      "remove 3",
      "1",
      "2."
    ]
  },
  "Function composition": {
    "why": "Composition passes the output of one function into another. Returning a closure lets the composed callable retain both functions without global state.",
    "how": "Return a function that applies g then f. Plan the input and output, then trace the example before coding.",
    "steps": [
      "3",
      "g gives 6",
      "f gives 7."
    ]
  },
  "Linear search": {
    "why": "Linear search checks candidates in sequence and works without sorted input. Worst-case time is O(n), with constant auxiliary space for a simple index search.",
    "how": "Return first matching index or -1. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Inspect 4, 2, then 7.",
      "Check the expected result against the task."
    ]
  },
  "Prefix range queries": {
    "why": "A prefix array stores cumulative sums with a leading zero. Subtracting two prefix values gives a half-open range sum in constant time after linear preprocessing.",
    "how": "Return sums for half-open index pairs. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Prefix [0,2,5,9]; 9-2=7.",
      "Check the expected result against the task."
    ]
  },
  "Merge sorted arrays": {
    "why": "Two sorted sequences can be merged by comparing their current heads. Each step consumes one element; append the unconsumed suffix when one side is exhausted.",
    "how": "Merge two sorted lists without sorting the combined list. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Take 1,2,3; append 4.",
      "Check the expected result against the task."
    ]
  },
  "Interval merging": {
    "why": "Sort intervals by start. Maintain a merged output; overlap exists when the next start is no greater than the previous end for closed intervals.",
    "how": "Merge overlapping closed intervals. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Sort; merge 1–4 with 3–6; append 8–9.",
      "Check the expected result against the task."
    ]
  },
  "Binary tree height": {
    "why": "Tree height can be defined as the number of nodes on the longest root-to-leaf path. Recursively compute both child heights and add one; empty tree height is zero.",
    "how": "Compute node-count height of a nested tuple tree. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Empty children",
      "0; leaf",
      "1; parent",
      "2."
    ]
  },
  "HTTP method semantics": {
    "why": "GET retrieves a representation without intended state mutation; POST commonly submits or creates; PUT replaces a target representation; DELETE removes it. Idempotence concerns intended server effects, not identical response bodies.",
    "how": "Classify whether a method is defined as idempotent among GET POST PUT DELETE PATCH. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Repeated PUT of same representation has same intended effect.",
      "Check the expected result against the task."
    ]
  },
  "Offset pagination metadata": {
    "why": "Pagination needs a bounded page size and deterministic ordering. Offset equals (page-1)*size for one-based pages; total pages uses ceiling division.",
    "how": "Return offset and total pages for positive page and size. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Page 2 starts at offset 10; 21 records need 3 pages.",
      "Check the expected result against the task."
    ]
  },
  "Ownership authorization": {
    "why": "Authentication identifies the caller; authorization decides whether that caller may perform an action. Object ownership must be checked server-side even when the request has a valid token.",
    "how": "Allow access for the owner or an administrator. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Caller 1, owner 2, not admin",
      "deny."
    ]
  },
  "Mean absolute error": {
    "why": "MAE averages absolute prediction errors. It uses the same units as the target and weights errors linearly. Compare paired observations and predictions of equal nonzero length.",
    "how": "Compute MAE for equal nonempty lists. Plan the input and output, then trace the example before coding.",
    "steps": [
      "Absolute errors 1 and 2; average 1.5.",
      "Check the expected result against the task."
    ]
  },
  "Precision and recall tradeoff": {
    "why": "Precision measures the fraction of predicted positives that are correct; recall measures the fraction of actual positives detected. A threshold can change both. Define zero-denominator behavior explicitly.",
    "how": "Return precision and recall, using zero for undefined ratios. Plan the input and output, then trace the example before coding.",
    "steps": [
      "3/4 precision; 3/5 recall.",
      "Check the expected result against the task."
    ]
  }
};
