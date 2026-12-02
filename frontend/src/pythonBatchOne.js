export const pythonBatchOne = [
  {
    "id": "Python-truthiness-and-explicit-none",
    "track": "Python",
    "level": 1,
    "title": "Truthiness and explicit None",
    "concept": "Falsy values include zero, empty containers and None. A missing value is not necessarily a falsy value.",
    "example": "0 is None # False",
    "task": "Return fallback only for None.",
    "starter": "def choose(value, fallback):\n    pass",
    "hint": "Use identity, not truthiness.",
    "solution": "def choose(value, fallback):\n    return fallback if value is None else value",
    "tests": "assert choose(0,9)==0\nassert choose(None,9)==9\nassert choose('',9)==''",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use identity, not truthiness.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-chained-comparisons",
    "track": "Python",
    "level": 1,
    "title": "Chained comparisons",
    "concept": "Python evaluates the middle operand once in a chained comparison. Bounds can be inclusive or exclusive independently.",
    "example": "0 <= 5 < 10 # True",
    "task": "Check whether a number lies in a half-open interval.",
    "starter": "def inside(x,lo,hi):\n    pass",
    "hint": "Include the lower bound, exclude the upper.",
    "solution": "def inside(x,lo,hi):\n    return lo <= x < hi",
    "tests": "assert inside(3,3,5)\nassert not inside(5,3,5)\nassert not inside(2,3,5)",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Include the lower bound, exclude the upper.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-string-partitioning",
    "track": "Python",
    "level": 1,
    "title": "String partitioning",
    "concept": "partition returns three strings: before, separator, after. Unlike split it always returns exactly three values.",
    "example": "'a=b=c'.partition('=')",
    "task": "Return the value after the first equals sign, or None if absent.",
    "starter": "def value_of(s):\n    pass",
    "hint": "Inspect the separator.",
    "solution": "def value_of(s):\n    a,sep,b = s.partition('=')\n    return b if sep else None",
    "tests": "assert value_of('a=b=c')=='b=c'\nassert value_of('a') is None\nassert value_of('a=')==''",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Inspect the separator.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-unicode-case-folding",
    "track": "Python",
    "level": 1,
    "title": "Unicode case folding",
    "concept": "casefold performs Unicode-aware caseless matching more aggressively than lower. It does not normalize accents.",
    "example": "'Straße'.casefold() # strasse",
    "task": "Compare two strings without case sensitivity.",
    "starter": "def same(a,b):\n    pass",
    "hint": "Fold both operands.",
    "solution": "def same(a,b):\n    return a.casefold() == b.casefold()",
    "tests": "assert same('Straße','STRASSE')\nassert not same('a','b')\nassert same('','')",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Fold both operands.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-string-translation-tables",
    "track": "Python",
    "level": 1,
    "title": "String translation tables",
    "concept": "str.translate maps Unicode code points to replacements or None for deletion. maketrans builds the mapping.",
    "example": "'a-b'.translate(str.maketrans('','','-'))",
    "task": "Remove ASCII punctuation from text.",
    "starter": "def clean(s):\n    pass",
    "hint": "Use the deletion argument to maketrans.",
    "solution": "def clean(s):\n    import string\n    return s.translate(str.maketrans('', '', string.punctuation))",
    "tests": "assert clean('a,b!')=='ab'\nassert clean('a b')=='a b'\nassert clean('')==''",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use the deletion argument to maketrans.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-padding-and-alignment",
    "track": "Python",
    "level": 1,
    "title": "Padding and alignment",
    "concept": "String padding specifies a minimum width, not a maximum. Longer input is preserved.",
    "example": "'7'.zfill(3) # 007",
    "task": "Format a nonnegative order number with at least six digits.",
    "starter": "def order(n):\n    pass",
    "hint": "Convert to text before padding.",
    "solution": "def order(n):\n    return str(n).zfill(6)",
    "tests": "assert order(7)=='000007'\nassert order(1234567)=='1234567'\nassert order(0)=='000000'",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Convert to text before padding.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-sequence-repetition-traps",
    "track": "Python",
    "level": 1,
    "title": "Sequence repetition traps",
    "concept": "Repeating a list repeats references to its elements. Build mutable nested objects separately.",
    "example": "[[] for _ in range(3)]",
    "task": "Create an independent grid of zeros.",
    "starter": "def grid(rows,cols):\n    pass",
    "hint": "Create each row inside the comprehension.",
    "solution": "def grid(rows,cols):\n    return [[0]*cols for _ in range(rows)]",
    "tests": "assert grid(2,2)==[[0,0],[0,0]]\nassert grid(0,2)==[]\nassert grid(2,0)==[[],[]]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Create each row inside the comprehension.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-extended-slice-assignment",
    "track": "Python",
    "level": 2,
    "title": "Extended slice assignment",
    "concept": "Assigning to a stepped slice replaces selected positions and requires matching lengths.",
    "example": "a=[0,1,2,3]; a[::2]=[8,9]",
    "task": "Return a copy with every even index replaced by zero.",
    "starter": "def mask(a):\n    pass",
    "hint": "Count selected positions first.",
    "solution": "def mask(a):\n    b=a.copy()\n    b[::2]=[0]*len(b[::2])\n    return b",
    "tests": "assert mask([1,2,3])==[0,2,0]\nassert mask([])==[]\nassert mask([8])==[0]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Count selected positions first.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-dictionary-merging",
    "track": "Python",
    "level": 1,
    "title": "Dictionary merging",
    "concept": "Dictionary union creates a new dictionary. Values from the right operand win on duplicate keys.",
    "example": "{'a':1}|{'a':2}",
    "task": "Merge default settings with user overrides.",
    "starter": "def settings(defaults,overrides):\n    pass",
    "hint": "Put overrides on the right.",
    "solution": "def settings(defaults,overrides):\n    return defaults | overrides",
    "tests": "assert settings({'a':1},{'a':2})=={'a':2}\nassert settings({}, {'b':3})=={'b':3}\nassert settings({'x':0},{})=={'x':0}",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Put overrides on the right.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-dictionary-views",
    "track": "Python",
    "level": 2,
    "title": "Dictionary views",
    "concept": "keys and items return dynamic views. Key views support set operations without copying the whole dictionary.",
    "example": "{'a':1}.keys() & {'a':2}.keys()",
    "task": "Return keys removed between two snapshots.",
    "starter": "def removed(old,new):\n    pass",
    "hint": "Subtract key views.",
    "solution": "def removed(old,new):\n    return old.keys()-new.keys()",
    "tests": "assert removed({'a':1,'b':2},{'b':3})=={'a'}\nassert removed({}, {})==set()\nassert removed({'x':1},{'x':2})==set()",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Subtract key views.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-set-symmetric-difference",
    "track": "Python",
    "level": 1,
    "title": "Set symmetric difference",
    "concept": "Symmetric difference keeps members belonging to exactly one of two sets.",
    "example": "{1,2}^{2,3} # {1,3}",
    "task": "Find permissions that changed between snapshots.",
    "starter": "def changed(a,b):\n    pass",
    "hint": "Use XOR on sets.",
    "solution": "def changed(a,b):\n    return set(a)^set(b)",
    "tests": "assert changed([1,2],[2,3])=={1,3}\nassert changed([],[])==set()\nassert changed([1,1],[1])==set()",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use XOR on sets.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-frozen-sets-as-keys",
    "track": "Python",
    "level": 2,
    "title": "Frozen sets as keys",
    "concept": "frozenset is immutable and hashable when its elements are hashable. Order does not affect equality.",
    "example": "frozenset([1,2]) == frozenset([2,1])",
    "task": "Count distinct unordered groups.",
    "starter": "def groups(items):\n    pass",
    "hint": "Canonicalize each group.",
    "solution": "def groups(items):\n    return len({frozenset(x) for x in items})",
    "tests": "assert groups([[1,2],[2,1],[3]])==2\nassert groups([])==0\nassert groups([[],[]])==1",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Canonicalize each group.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-starred-unpacking",
    "track": "Python",
    "level": 1,
    "title": "Starred unpacking",
    "concept": "A starred assignment collects remaining values into a list. Exactly one starred target is permitted at a given level.",
    "example": "first,*middle,last=[1,2,3,4]",
    "task": "Return first and last values with middle values separately.",
    "starter": "def edges(a):\n    pass",
    "hint": "Use one starred target.",
    "solution": "def edges(a):\n    first,*middle,last=a\n    return first,middle,last",
    "tests": "assert edges([1,2])==(1,[],2)\nassert edges([1,2,3])==(1,[2],3)\nassert edges('abc')==('a',['b'],'c')",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use one starred target.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-positional-only-parameters",
    "track": "Python",
    "level": 2,
    "title": "Positional-only parameters",
    "concept": "Parameters before slash cannot be passed by keyword. This protects callers from changes to internal parameter names.",
    "example": "def f(x, /): return x",
    "task": "Define a positional-only doubling function.",
    "starter": "def double(x, /):\n    pass",
    "hint": "Place slash after x.",
    "solution": "def double(x, /):\n    return x*2",
    "tests": "assert double(3)==6\nassert double(-2)==-4\nassert double('a')=='aa'",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Place slash after x.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-keyword-only-parameters",
    "track": "Python",
    "level": 2,
    "title": "Keyword-only parameters",
    "concept": "Parameters after a bare star must be supplied by keyword, making configuration explicit.",
    "example": "def f(*, enabled=True): return enabled",
    "task": "Compute a price with an explicit keyword-only tax rate.",
    "starter": "def total(price, *, rate=0.1):\n    pass",
    "hint": "Use a bare star.",
    "solution": "def total(price, *, rate=0.1):\n    return round(price*(1+rate),2)",
    "tests": "assert total(100)==110\nassert total(100,rate=0)==100\nassert total(20,rate=0.25)==25",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use a bare star.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-function-annotations",
    "track": "Python",
    "level": 2,
    "title": "Function annotations",
    "concept": "Annotations describe intended types but Python does not enforce them automatically at runtime.",
    "example": "def f(x: int) -> int: return x",
    "task": "Implement an annotated string length function.",
    "starter": "def length(s: str) -> int:\n    pass",
    "hint": "Annotate input and output.",
    "solution": "def length(s: str) -> int:\n    return len(s)",
    "tests": "assert length('abc')==3\nassert length('')==0\nassert length.__annotations__['return'] is int",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Annotate input and output.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-callable-objects",
    "track": "Python",
    "level": 2,
    "title": "Callable objects",
    "concept": "An instance with __call__ can be invoked like a function while retaining instance state.",
    "example": "callable(str) # True",
    "task": "Build a callable multiplier factory using a class.",
    "starter": "def make_multiplier(factor):\n    pass",
    "hint": "Define __call__ on a class.",
    "solution": "def make_multiplier(factor):\n    class Multiplier:\n        def __call__(self,x):\n            return x*factor\n    return Multiplier()",
    "tests": "assert make_multiplier(3)(4)==12\nassert make_multiplier(0)(9)==0\nassert callable(make_multiplier(2))",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Define __call__ on a class.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-property-validation",
    "track": "Python",
    "level": 2,
    "title": "Property validation",
    "concept": "A property setter intercepts attribute assignment and can enforce an invariant.",
    "example": "property(lambda self: 1)",
    "task": "Create an object with a nonnegative balance property.",
    "starter": "def account(initial):\n    pass",
    "hint": "Store the value under a different attribute name.",
    "solution": "def account(initial):\n    class Account:\n        @property\n        def balance(self):\n            return self._balance\n        @balance.setter\n        def balance(self,v):\n            if v<0: raise ValueError('negative')\n            self._balance=v\n    a=Account()\n    a.balance=initial\n    return a",
    "tests": "assert account(3).balance==3\nassert account(0).balance==0\nassert hasattr(type(account(1)),'balance')",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Store the value under a different attribute name.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-class-methods",
    "track": "Python",
    "level": 2,
    "title": "Class methods",
    "concept": "classmethod receives the class rather than an instance. It is useful for alternate constructors.",
    "example": "@classmethod\ndef from_text(cls,s): ...",
    "task": "Create a class with an alternate constructor parsing a number.",
    "starter": "def number_class():\n    pass",
    "hint": "Construct through cls.",
    "solution": "def number_class():\n    class Number:\n        def __init__(self,value): self.value=value\n        @classmethod\n        def from_text(cls,s): return cls(int(s))\n    return Number",
    "tests": "assert number_class().from_text('42').value==42\nassert number_class().from_text('-1').value==-1\nassert number_class()(0).value==0",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Construct through cls.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-static-methods",
    "track": "Python",
    "level": 2,
    "title": "Static methods",
    "concept": "staticmethod does not receive self or cls. It groups a helper with a related class without implicit state.",
    "example": "staticmethod(abs)",
    "task": "Return a class with a static Celsius conversion helper.",
    "starter": "def converter():\n    pass",
    "hint": "Decorate the helper.",
    "solution": "def converter():\n    class Converter:\n        @staticmethod\n        def fahrenheit(c): return c*9/5+32\n    return Converter",
    "tests": "assert converter().fahrenheit(0)==32\nassert converter().fahrenheit(100)==212\nassert converter()().fahrenheit(-40)==-40",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Decorate the helper.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-composition-over-inheritance",
    "track": "Python",
    "level": 2,
    "title": "Composition over inheritance",
    "concept": "Composition delegates behavior to a contained object. It allows independent components to be replaced.",
    "example": "# service stores a repository object",
    "task": "Return a service that delegates lookup to a supplied callable.",
    "starter": "def service(lookup):\n    pass",
    "hint": "Delegate instead of subclassing.",
    "solution": "def service(lookup):\n    class Service:\n        def get(self,key): return lookup(key)\n    return Service()",
    "tests": "assert service(lambda k:k*2).get(3)==6\nassert service(str).get(7)=='7'\nassert service(lambda k:None).get(0) is None",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Delegate instead of subclassing.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-custom-equality",
    "track": "Python",
    "level": 2,
    "title": "Custom equality",
    "concept": "__eq__ defines value equality. Return NotImplemented for unsupported operand types so Python can try reflected comparison.",
    "example": "# a.__eq__(b) implements a == b",
    "task": "Return a class comparing objects by their stored identifier.",
    "starter": "def entity_class():\n    pass",
    "hint": "Check the operand type.",
    "solution": "def entity_class():\n    class Entity:\n        def __init__(self,id): self.id=id\n        def __eq__(self,other):\n            if not isinstance(other,Entity): return NotImplemented\n            return self.id==other.id\n    return Entity",
    "tests": "assert (lambda C:C(1)==C(1))(entity_class())\nassert (lambda C:C(1)!=C(2))(entity_class())\nassert entity_class()(1)!=1",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Check the operand type.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-custom-representation",
    "track": "Python",
    "level": 2,
    "title": "Custom representation",
    "concept": "repr is intended for debugging and should be unambiguous. str is intended for human-readable output.",
    "example": "repr('hello') # includes quotes",
    "task": "Return a class whose repr shows its value.",
    "starter": "def box_class():\n    pass",
    "hint": "Use !r in an f-string.",
    "solution": "def box_class():\n    class Box:\n        def __init__(self,v): self.v=v\n        def __repr__(self): return f'Box({self.v!r})'\n    return Box",
    "tests": "assert repr(box_class()(3))=='Box(3)'\nassert repr(box_class()('a'))==\"Box('a')\"\nassert repr(box_class()(None))=='Box(None)'",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use !r in an f-string.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-abstract-base-classes",
    "track": "Python",
    "level": 3,
    "title": "Abstract base classes",
    "concept": "An abstract method specifies a required interface. A class with unimplemented abstract methods cannot be instantiated.",
    "example": "from abc import ABC, abstractmethod",
    "task": "Return a concrete implementation of an abstract area interface.",
    "starter": "def shape_class():\n    pass",
    "hint": "Implement the abstract method in the subclass.",
    "solution": "def shape_class():\n    from abc import ABC,abstractmethod\n    class Shape(ABC):\n        @abstractmethod\n        def area(self): pass\n    class Square(Shape):\n        def __init__(self,s): self.s=s\n        def area(self): return self.s**2\n    return Square",
    "tests": "assert shape_class()(3).area()==9\nassert shape_class()(0).area()==0\nassert shape_class()(2.5).area()==6.25",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Implement the abstract method in the subclass.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-slots-and-instance-layout",
    "track": "Python",
    "level": 3,
    "title": "Slots and instance layout",
    "concept": "__slots__ declares allowed instance attributes and can avoid per-instance dictionaries when inheritance permits.",
    "example": "class Point: __slots__=('x','y')",
    "task": "Return a slotted point class.",
    "starter": "def point_class():\n    pass",
    "hint": "Declare both coordinate names.",
    "solution": "def point_class():\n    class Point:\n        __slots__=('x','y')\n        def __init__(self,x,y): self.x,self.y=x,y\n    return Point",
    "tests": "assert point_class()(1,2).x==1\nassert point_class()(1,2).y==2\nassert not hasattr(point_class()(1,2),'__dict__')",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Declare both coordinate names.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-deep-copying-nested-data",
    "track": "Python",
    "level": 2,
    "title": "Deep copying nested data",
    "concept": "deepcopy recursively copies supported nested objects and preserves internal alias relationships through memoization.",
    "example": "import copy; copy.deepcopy([[1]])",
    "task": "Copy a nested list and append a value to its first row without mutating input.",
    "starter": "def extend_copy(a,v):\n    pass",
    "hint": "Copy before modifying the inner list.",
    "solution": "def extend_copy(a,v):\n    from copy import deepcopy\n    b=deepcopy(a)\n    b[0].append(v)\n    return b",
    "tests": "assert extend_copy([[1]],2)==[[1,2]]\nassert (lambda a: (extend_copy(a,9),a)[1]==[[1]])([[1]])\nassert extend_copy([[]],0)==[[0]]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Copy before modifying the inner list.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-exception-else-and-finally",
    "track": "Python",
    "level": 2,
    "title": "Exception else and finally",
    "concept": "else runs when the try suite succeeds; finally runs during normal or exceptional exit. Keep protected code narrow.",
    "example": "try:\n    x=int('3')\nexcept ValueError: pass\nelse: print(x)",
    "task": "Parse an integer and return a success flag and value.",
    "starter": "def parse(s):\n    pass",
    "hint": "Return success in else.",
    "solution": "def parse(s):\n    try:\n        n=int(s)\n    except ValueError:\n        return False,None\n    else:\n        return True,n",
    "tests": "assert parse('3')==(True,3)\nassert parse('x')==(False,None)\nassert parse('-2')==(True,-2)",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Return success in else.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-custom-exceptions",
    "track": "Python",
    "level": 2,
    "title": "Custom exceptions",
    "concept": "A custom exception gives callers a domain-specific error type they can catch separately.",
    "example": "class InvalidAge(ValueError): pass",
    "task": "Return a validator that raises a custom ValueError subclass for negative values.",
    "starter": "def validator():\n    pass",
    "hint": "Subclass ValueError and raise it.",
    "solution": "def validator():\n    class NegativeValue(ValueError): pass\n    def check(n):\n        if n<0: raise NegativeValue('negative')\n        return n\n    return check",
    "tests": "assert validator()(3)==3\nassert validator()(0)==0\nassert callable(validator())",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Subclass ValueError and raise it.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-assertions-and-invariants",
    "track": "Python",
    "level": 2,
    "title": "Assertions and invariants",
    "concept": "assert checks developer assumptions and can be disabled with optimization. Do not use it for security or user input validation.",
    "example": "assert 2+2==4",
    "task": "Calculate the midpoint of ordered bounds using an assertion.",
    "starter": "def midpoint(lo,hi):\n    pass",
    "hint": "Assert the ordering before computing.",
    "solution": "def midpoint(lo,hi):\n    assert lo<=hi\n    return (lo+hi)/2",
    "tests": "assert midpoint(0,10)==5\nassert midpoint(3,3)==3\nassert midpoint(-4,2)==-1",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Assert the ordering before computing.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-path-manipulation",
    "track": "Python",
    "level": 2,
    "title": "Path manipulation",
    "concept": "pathlib separates path operations from raw string manipulation. PurePosixPath works without accessing the filesystem.",
    "example": "from pathlib import PurePosixPath",
    "task": "Return the final extension of a POSIX path.",
    "starter": "def extension(s):\n    pass",
    "hint": "Use suffix, not split on every dot.",
    "solution": "def extension(s):\n    from pathlib import PurePosixPath\n    return PurePosixPath(s).suffix",
    "tests": "assert extension('/a/b.tar.gz')=='.gz'\nassert extension('/a/.env')==''\nassert extension('file')==''",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Use suffix, not split on every dot.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-csv-parsing",
    "track": "Python",
    "level": 2,
    "title": "CSV parsing",
    "concept": "CSV fields may contain delimiters inside quotes. csv.reader handles quoting rules that split cannot.",
    "example": "import csv; list(csv.reader(['a,\"b,c\"']))",
    "task": "Parse one CSV record into fields.",
    "starter": "def record(s):\n    pass",
    "hint": "Use the standard parser.",
    "solution": "def record(s):\n    import csv\n    return next(csv.reader([s]))",
    "tests": "assert record('a,\"b,c\"')==['a','b,c']\nassert record('a,,b')==['a','','b']\nassert record('')==[]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use the standard parser.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-in-memory-text-streams",
    "track": "Python",
    "level": 2,
    "title": "In-memory text streams",
    "concept": "StringIO behaves like a text file without disk access. Its cursor moves as you read or write.",
    "example": "from io import StringIO",
    "task": "Write each supplied line followed by a newline and return the resulting text.",
    "starter": "def render_lines(lines):\n    pass",
    "hint": "Read the buffer with getvalue.",
    "solution": "def render_lines(lines):\n    from io import StringIO\n    f=StringIO()\n    for line in lines: f.write(line+'\\n')\n    return f.getvalue()",
    "tests": "assert render_lines(['a','b'])=='a\\nb\\n'\nassert render_lines([])==''\nassert render_lines([''])=='\\n'",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Read the buffer with getvalue.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-binary-encoding",
    "track": "Python",
    "level": 2,
    "title": "Binary encoding",
    "concept": "Strings contain Unicode characters; bytes contain integers from 0 to 255. UTF-8 uses variable-length encoding.",
    "example": "len('é'.encode('utf-8')) # 2",
    "task": "Return the UTF-8 byte length of text.",
    "starter": "def byte_length(s):\n    pass",
    "hint": "Encode before measuring.",
    "solution": "def byte_length(s):\n    return len(s.encode('utf-8'))",
    "tests": "assert byte_length('é')==2\nassert byte_length('abc')==3\nassert byte_length('😀')==4",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Encode before measuring.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-base64-transport-encoding",
    "track": "Python",
    "level": 2,
    "title": "Base64 transport encoding",
    "concept": "Base64 converts bytes to printable ASCII. It is encoding, not encryption.",
    "example": "import base64; base64.b64encode(b'hi')",
    "task": "Encode text as a Base64 string.",
    "starter": "def encode(s):\n    pass",
    "hint": "Convert text to bytes first.",
    "solution": "def encode(s):\n    import base64\n    return base64.b64encode(s.encode()).decode('ascii')",
    "tests": "assert encode('hi')=='aGk='\nassert encode('')==''\nassert encode('é')=='w6k='",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Convert text to bytes first.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-cryptographic-hashing",
    "track": "Python",
    "level": 2,
    "title": "Cryptographic hashing",
    "concept": "SHA-256 produces a deterministic digest of bytes. It is not reversible and is not sufficient alone for password storage.",
    "example": "import hashlib; hashlib.sha256(b'a').hexdigest()",
    "task": "Return the SHA-256 hex digest of text.",
    "starter": "def digest(s):\n    pass",
    "hint": "Hash encoded bytes and use hexdigest.",
    "solution": "def digest(s):\n    import hashlib\n    return hashlib.sha256(s.encode()).hexdigest()",
    "tests": "assert digest('')=='e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'\nassert len(digest('a'))==64\nassert digest('a')!=digest('b')",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Hash encoded bytes and use hexdigest.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-date-arithmetic",
    "track": "Python",
    "level": 2,
    "title": "Date arithmetic",
    "concept": "date subtraction returns a timedelta; its days attribute is an integer for date-only values.",
    "example": "from datetime import date; date(2024,3,1)-date(2024,2,28)",
    "task": "Return signed days between two ISO dates.",
    "starter": "def days_between(a,b):\n    pass",
    "hint": "Parse both dates and subtract in order.",
    "solution": "def days_between(a,b):\n    from datetime import date\n    return (date.fromisoformat(b)-date.fromisoformat(a)).days",
    "tests": "assert days_between('2024-02-28','2024-03-01')==2\nassert days_between('2025-01-02','2025-01-01')==-1\nassert days_between('2025-01-01','2025-01-01')==0",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Parse both dates and subtract in order.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-time-zone-aware-timestamps",
    "track": "Python",
    "level": 3,
    "title": "Time zone aware timestamps",
    "concept": "An aware datetime has a UTC offset. Convert with astimezone rather than replacing tzinfo, which changes interpretation.",
    "example": "from datetime import datetime,timezone",
    "task": "Convert an offset-aware ISO timestamp to UTC ISO text.",
    "starter": "def utc(s):\n    pass",
    "hint": "Convert the instant to UTC.",
    "solution": "def utc(s):\n    from datetime import datetime,timezone\n    return datetime.fromisoformat(s).astimezone(timezone.utc).isoformat()",
    "tests": "assert utc('2025-01-01T05:30:00+05:30')=='2025-01-01T00:00:00+00:00'\nassert utc('2025-01-01T00:00:00+00:00')=='2025-01-01T00:00:00+00:00'\nassert utc('2025-01-01T23:00:00-02:00')=='2025-01-02T01:00:00+00:00'",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Convert the instant to UTC.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-floating-point-tolerance",
    "track": "Python",
    "level": 2,
    "title": "Floating point tolerance",
    "concept": "Binary floating point cannot represent every decimal exactly. isclose compares using relative and absolute tolerances.",
    "example": "0.1+0.2==0.3 # False",
    "task": "Compare readings with absolute tolerance 0.001 only.",
    "starter": "def close(a,b):\n    pass",
    "hint": "Disable relative tolerance explicitly.",
    "solution": "def close(a,b):\n    import math\n    return math.isclose(a,b,rel_tol=0,abs_tol=0.001)",
    "tests": "assert close(0.1+0.2,0.3)\nassert not close(1,1.01)\nassert close(0,0.0005)",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Disable relative tolerance explicitly.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-rational-arithmetic",
    "track": "Python",
    "level": 2,
    "title": "Rational arithmetic",
    "concept": "Fraction stores an exact rational number reduced to lowest terms. Construct from integers or strings to avoid floating point artifacts.",
    "example": "from fractions import Fraction; Fraction(1,3)+Fraction(1,6)",
    "task": "Add two fractions and return numerator and denominator.",
    "starter": "def add_fraction(a,b,c,d):\n    pass",
    "hint": "Let Fraction reduce the result.",
    "solution": "def add_fraction(a,b,c,d):\n    from fractions import Fraction\n    r=Fraction(a,b)+Fraction(c,d)\n    return r.numerator,r.denominator",
    "tests": "assert add_fraction(1,3,1,6)==(1,2)\nassert add_fraction(1,2,-1,2)==(0,1)\nassert add_fraction(2,3,2,3)==(4,3)",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Let Fraction reduce the result.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-integer-bit-flags",
    "track": "Python",
    "level": 2,
    "title": "Integer bit flags",
    "concept": "Bitwise AND tests flags, OR sets them and AND with complement clears them. Flags should occupy distinct bit positions.",
    "example": "5 & 4 # 4",
    "task": "Clear the supplied bit mask from a permission integer.",
    "starter": "def clear_flags(flags,mask):\n    pass",
    "hint": "Invert the mask before AND.",
    "solution": "def clear_flags(flags,mask):\n    return flags & ~mask",
    "tests": "assert clear_flags(7,2)==5\nassert clear_flags(0,4)==0\nassert clear_flags(15,3)==12",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Invert the mask before AND.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-seeded-random-generators",
    "track": "Python",
    "level": 2,
    "title": "Seeded random generators",
    "concept": "A local Random instance isolates pseudorandom state. A seed makes a sequence reproducible, not cryptographically secure.",
    "example": "import random; random.Random(42).random()",
    "task": "Shuffle a copy reproducibly using a local seed.",
    "starter": "def shuffled(a,seed):\n    pass",
    "hint": "Copy before shuffling.",
    "solution": "def shuffled(a,seed):\n    import random\n    b=list(a)\n    random.Random(seed).shuffle(b)\n    return b",
    "tests": "assert shuffled([1,2,3],5)==shuffled([1,2,3],5)\nassert sorted(shuffled([3,1,2],7))==[1,2,3]\nassert shuffled([],0)==[]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Copy before shuffling.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-partial-function-application",
    "track": "Python",
    "level": 2,
    "title": "Partial function application",
    "concept": "functools.partial binds some arguments and returns a callable accepting the remaining ones.",
    "example": "from functools import partial; partial(pow,2)(3)",
    "task": "Return a callable that raises a fixed base to a supplied exponent.",
    "starter": "def power_of(base):\n    pass",
    "hint": "Bind the first argument of pow.",
    "solution": "def power_of(base):\n    from functools import partial\n    return partial(pow,base)",
    "tests": "assert power_of(2)(3)==8\nassert power_of(3)(0)==1\nassert power_of(5)(2)==25",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Bind the first argument of pow.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-iterator-chaining",
    "track": "Python",
    "level": 2,
    "title": "Iterator chaining",
    "concept": "itertools.chain lazily traverses consecutive iterables without constructing a combined list.",
    "example": "from itertools import chain; list(chain([1],[2]))",
    "task": "Return a lazy iterator over multiple batches.",
    "starter": "def flatten_batches(batches):\n    pass",
    "hint": "Use chain.from_iterable.",
    "solution": "def flatten_batches(batches):\n    from itertools import chain\n    return chain.from_iterable(batches)",
    "tests": "assert list(flatten_batches([[1],[],[2,3]]))==[1,2,3]\nassert list(flatten_batches([]))==[]\nassert iter(flatten_batches([[1]])) is not None",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use chain.from_iterable.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-iterator-grouping",
    "track": "Python",
    "level": 3,
    "title": "Iterator grouping",
    "concept": "itertools.groupby groups consecutive equal keys, not all equal keys globally. Consume each group before advancing.",
    "example": "from itertools import groupby",
    "task": "Run-length encode consecutive values into value/count pairs.",
    "starter": "def runs(a):\n    pass",
    "hint": "Count each consecutive group.",
    "solution": "def runs(a):\n    from itertools import groupby\n    return [(k,sum(1 for _ in g)) for k,g in groupby(a)]",
    "tests": "assert runs('aabba')==[('a',2),('b',2),('a',1)]\nassert runs([])==[]\nassert runs([1,1])==[(1,2)]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Count each consecutive group.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-cartesian-products",
    "track": "Python",
    "level": 2,
    "title": "Cartesian products",
    "concept": "itertools.product enumerates combinations by choosing one item from each input iterable.",
    "example": "from itertools import product; list(product('ab',[1,2]))",
    "task": "Return all shirt and size combinations.",
    "starter": "def variants(colors,sizes):\n    pass",
    "hint": "Use product rather than zip.",
    "solution": "def variants(colors,sizes):\n    from itertools import product\n    return list(product(colors,sizes))",
    "tests": "assert variants(['red'],['S','M'])==[('red','S'),('red','M')]\nassert variants([],['S'])==[]\nassert variants(['a'],[])==[]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use product rather than zip.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-bounded-queues",
    "track": "Python",
    "level": 2,
    "title": "Bounded queues",
    "concept": "A deque with maxlen automatically discards the oldest element when appending to a full deque.",
    "example": "from collections import deque; deque([1,2,3],maxlen=2)",
    "task": "Return the last n events using a bounded deque.",
    "starter": "def recent(events,n):\n    pass",
    "hint": "Set maxlen when constructing the deque.",
    "solution": "def recent(events,n):\n    from collections import deque\n    return list(deque(events,maxlen=n))",
    "tests": "assert recent([1,2,3],2)==[2,3]\nassert recent([1],0)==[]\nassert recent([],3)==[]",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Set maxlen when constructing the deque.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-named-tuple-records",
    "track": "Python",
    "level": 2,
    "title": "Named tuple records",
    "concept": "namedtuple creates immutable tuple subclasses with named fields and positional access.",
    "example": "from collections import namedtuple",
    "task": "Return an immutable coordinate record with x and y fields.",
    "starter": "def coordinate(x,y):\n    pass",
    "hint": "Define field names in namedtuple.",
    "solution": "def coordinate(x,y):\n    from collections import namedtuple\n    Point=namedtuple('Point','x y')\n    return Point(x,y)",
    "tests": "assert coordinate(1,2).x==1\nassert coordinate(1,2).y==2\nassert coordinate(1,2)==(1,2)",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Define field names in namedtuple.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-default-dictionaries",
    "track": "Python",
    "level": 2,
    "title": "Default dictionaries",
    "concept": "defaultdict invokes a factory for missing keys accessed through indexing. get does not invoke the factory.",
    "example": "from collections import defaultdict; defaultdict(list)",
    "task": "Build an index mapping each word to its positions.",
    "starter": "def positions(words):\n    pass",
    "hint": "Use list as the missing-value factory.",
    "solution": "def positions(words):\n    from collections import defaultdict\n    out=defaultdict(list)\n    for i,w in enumerate(words): out[w].append(i)\n    return dict(out)",
    "tests": "assert positions(['a','b','a'])=={'a':[0,2],'b':[1]}\nassert positions([])=={}\nassert positions(['x'])=={'x':[0]}",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Use list as the missing-value factory.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Python-binary-packing",
    "track": "Python",
    "level": 3,
    "title": "Binary packing",
    "concept": "struct converts numeric values into fixed-width binary representations. Explicit byte order makes formats portable.",
    "example": "import struct; struct.pack('>H',258)",
    "task": "Encode an unsigned 16-bit integer in big-endian byte order.",
    "starter": "def pack_number(n):\n    pass",
    "hint": "Use > for big-endian and H for unsigned short.",
    "solution": "def pack_number(n):\n    import struct\n    return struct.pack('>H',n)",
    "tests": "assert pack_number(258)==bytes([1,2])\nassert pack_number(0)==bytes([0,0])\nassert pack_number(65535)==bytes([255,255])",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Use > for big-endian and H for unsigned short.",
      "Ignore the edge cases",
      "Return a fixed value"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Python-context-local-state",
    "track": "Python",
    "level": 3,
    "title": "Context-local state",
    "concept": "ContextVar stores values per execution context, useful for request-local state in asynchronous programs. Reset using the token returned by set.",
    "example": "from contextvars import ContextVar",
    "task": "Temporarily set a context variable and restore its prior value.",
    "starter": "def temporary(value):\n    pass",
    "hint": "Reset the token in finally.",
    "solution": "def temporary(value):\n    from contextvars import ContextVar\n    v=ContextVar('v',default='original')\n    token=v.set(value)\n    try: current=v.get()\n    finally: v.reset(token)\n    return current,v.get()",
    "tests": "assert temporary('new')==('new','original')\nassert temporary(None)==(None,'original')\nassert temporary(0)==(0,'original')",
    "question": "Which approach correctly handles this task?",
    "options": [
      "Ignore the input and return a constant",
      "Reset the token in finally.",
      "Convert every input to a string first"
    ],
    "answer": 1,
    "packages": []
  }
];
export const pythonBatchOneGuides = {
  "Truthiness and explicit None": {
    "why": "Falsy values include zero, empty containers and None. A missing value is not necessarily a falsy value.",
    "how": "Use identity, not truthiness.",
    "steps": [
      "Identify the inputs and expected return value: Return fallback only for None.",
      "return fallback if value is None else value",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Chained comparisons": {
    "why": "Python evaluates the middle operand once in a chained comparison. Bounds can be inclusive or exclusive independently.",
    "how": "Include the lower bound, exclude the upper.",
    "steps": [
      "Identify the inputs and expected return value: Check whether a number lies in a half-open interval.",
      "return lo <= x < hi",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "String partitioning": {
    "why": "partition returns three strings: before, separator, after. Unlike split it always returns exactly three values.",
    "how": "Inspect the separator.",
    "steps": [
      "Identify the inputs and expected return value: Return the value after the first equals sign, or None if absent.",
      "a,sep,b = s.partition('=')",
      "return b if sep else None",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Unicode case folding": {
    "why": "casefold performs Unicode-aware caseless matching more aggressively than lower. It does not normalize accents.",
    "how": "Fold both operands.",
    "steps": [
      "Identify the inputs and expected return value: Compare two strings without case sensitivity.",
      "return a.casefold() == b.casefold()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "String translation tables": {
    "why": "str.translate maps Unicode code points to replacements or None for deletion. maketrans builds the mapping.",
    "how": "Use the deletion argument to maketrans.",
    "steps": [
      "Identify the inputs and expected return value: Remove ASCII punctuation from text.",
      "import string",
      "return s.translate(str.maketrans('', '', string.punctuation))",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Padding and alignment": {
    "why": "String padding specifies a minimum width, not a maximum. Longer input is preserved.",
    "how": "Convert to text before padding.",
    "steps": [
      "Identify the inputs and expected return value: Format a nonnegative order number with at least six digits.",
      "return str(n).zfill(6)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Sequence repetition traps": {
    "why": "Repeating a list repeats references to its elements. Build mutable nested objects separately.",
    "how": "Create each row inside the comprehension.",
    "steps": [
      "Identify the inputs and expected return value: Create an independent grid of zeros.",
      "return [[0]*cols for _ in range(rows)]",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Extended slice assignment": {
    "why": "Assigning to a stepped slice replaces selected positions and requires matching lengths.",
    "how": "Count selected positions first.",
    "steps": [
      "Identify the inputs and expected return value: Return a copy with every even index replaced by zero.",
      "b=a.copy()",
      "b[::2]=[0]*len(b[::2])",
      "return b",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Dictionary merging": {
    "why": "Dictionary union creates a new dictionary. Values from the right operand win on duplicate keys.",
    "how": "Put overrides on the right.",
    "steps": [
      "Identify the inputs and expected return value: Merge default settings with user overrides.",
      "return defaults | overrides",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Dictionary views": {
    "why": "keys and items return dynamic views. Key views support set operations without copying the whole dictionary.",
    "how": "Subtract key views.",
    "steps": [
      "Identify the inputs and expected return value: Return keys removed between two snapshots.",
      "return old.keys()-new.keys()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Set symmetric difference": {
    "why": "Symmetric difference keeps members belonging to exactly one of two sets.",
    "how": "Use XOR on sets.",
    "steps": [
      "Identify the inputs and expected return value: Find permissions that changed between snapshots.",
      "return set(a)^set(b)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Frozen sets as keys": {
    "why": "frozenset is immutable and hashable when its elements are hashable. Order does not affect equality.",
    "how": "Canonicalize each group.",
    "steps": [
      "Identify the inputs and expected return value: Count distinct unordered groups.",
      "return len({frozenset(x) for x in items})",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Starred unpacking": {
    "why": "A starred assignment collects remaining values into a list. Exactly one starred target is permitted at a given level.",
    "how": "Use one starred target.",
    "steps": [
      "Identify the inputs and expected return value: Return first and last values with middle values separately.",
      "first,*middle,last=a",
      "return first,middle,last",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Positional-only parameters": {
    "why": "Parameters before slash cannot be passed by keyword. This protects callers from changes to internal parameter names.",
    "how": "Place slash after x.",
    "steps": [
      "Identify the inputs and expected return value: Define a positional-only doubling function.",
      "return x*2",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Keyword-only parameters": {
    "why": "Parameters after a bare star must be supplied by keyword, making configuration explicit.",
    "how": "Use a bare star.",
    "steps": [
      "Identify the inputs and expected return value: Compute a price with an explicit keyword-only tax rate.",
      "return round(price*(1+rate),2)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Function annotations": {
    "why": "Annotations describe intended types but Python does not enforce them automatically at runtime.",
    "how": "Annotate input and output.",
    "steps": [
      "Identify the inputs and expected return value: Implement an annotated string length function.",
      "return len(s)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Callable objects": {
    "why": "An instance with __call__ can be invoked like a function while retaining instance state.",
    "how": "Define __call__ on a class.",
    "steps": [
      "Identify the inputs and expected return value: Build a callable multiplier factory using a class.",
      "class Multiplier:",
      "def __call__(self,x):",
      "return x*factor",
      "return Multiplier()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Property validation": {
    "why": "A property setter intercepts attribute assignment and can enforce an invariant.",
    "how": "Store the value under a different attribute name.",
    "steps": [
      "Identify the inputs and expected return value: Create an object with a nonnegative balance property.",
      "class Account:",
      "@property",
      "def balance(self):",
      "return self._balance",
      "@balance.setter",
      "def balance(self,v):",
      "if v<0: raise ValueError('negative')",
      "self._balance=v",
      "a=Account()",
      "a.balance=initial",
      "return a",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Class methods": {
    "why": "classmethod receives the class rather than an instance. It is useful for alternate constructors.",
    "how": "Construct through cls.",
    "steps": [
      "Identify the inputs and expected return value: Create a class with an alternate constructor parsing a number.",
      "class Number:",
      "def __init__(self,value): self.value=value",
      "@classmethod",
      "def from_text(cls,s): return cls(int(s))",
      "return Number",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Static methods": {
    "why": "staticmethod does not receive self or cls. It groups a helper with a related class without implicit state.",
    "how": "Decorate the helper.",
    "steps": [
      "Identify the inputs and expected return value: Return a class with a static Celsius conversion helper.",
      "class Converter:",
      "@staticmethod",
      "def fahrenheit(c): return c*9/5+32",
      "return Converter",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Composition over inheritance": {
    "why": "Composition delegates behavior to a contained object. It allows independent components to be replaced.",
    "how": "Delegate instead of subclassing.",
    "steps": [
      "Identify the inputs and expected return value: Return a service that delegates lookup to a supplied callable.",
      "class Service:",
      "def get(self,key): return lookup(key)",
      "return Service()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Custom equality": {
    "why": "__eq__ defines value equality. Return NotImplemented for unsupported operand types so Python can try reflected comparison.",
    "how": "Check the operand type.",
    "steps": [
      "Identify the inputs and expected return value: Return a class comparing objects by their stored identifier.",
      "class Entity:",
      "def __init__(self,id): self.id=id",
      "def __eq__(self,other):",
      "if not isinstance(other,Entity): return NotImplemented",
      "return self.id==other.id",
      "return Entity",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Custom representation": {
    "why": "repr is intended for debugging and should be unambiguous. str is intended for human-readable output.",
    "how": "Use !r in an f-string.",
    "steps": [
      "Identify the inputs and expected return value: Return a class whose repr shows its value.",
      "class Box:",
      "def __init__(self,v): self.v=v",
      "def __repr__(self): return f'Box({self.v!r})'",
      "return Box",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Abstract base classes": {
    "why": "An abstract method specifies a required interface. A class with unimplemented abstract methods cannot be instantiated.",
    "how": "Implement the abstract method in the subclass.",
    "steps": [
      "Identify the inputs and expected return value: Return a concrete implementation of an abstract area interface.",
      "from abc import ABC,abstractmethod",
      "class Shape(ABC):",
      "@abstractmethod",
      "def area(self): pass",
      "class Square(Shape):",
      "def __init__(self,s): self.s=s",
      "def area(self): return self.s**2",
      "return Square",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Slots and instance layout": {
    "why": "__slots__ declares allowed instance attributes and can avoid per-instance dictionaries when inheritance permits.",
    "how": "Declare both coordinate names.",
    "steps": [
      "Identify the inputs and expected return value: Return a slotted point class.",
      "class Point:",
      "__slots__=('x','y')",
      "def __init__(self,x,y): self.x,self.y=x,y",
      "return Point",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Deep copying nested data": {
    "why": "deepcopy recursively copies supported nested objects and preserves internal alias relationships through memoization.",
    "how": "Copy before modifying the inner list.",
    "steps": [
      "Identify the inputs and expected return value: Copy a nested list and append a value to its first row without mutating input.",
      "from copy import deepcopy",
      "b=deepcopy(a)",
      "b[0].append(v)",
      "return b",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Exception else and finally": {
    "why": "else runs when the try suite succeeds; finally runs during normal or exceptional exit. Keep protected code narrow.",
    "how": "Return success in else.",
    "steps": [
      "Identify the inputs and expected return value: Parse an integer and return a success flag and value.",
      "try:",
      "n=int(s)",
      "except ValueError:",
      "return False,None",
      "else:",
      "return True,n",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Custom exceptions": {
    "why": "A custom exception gives callers a domain-specific error type they can catch separately.",
    "how": "Subclass ValueError and raise it.",
    "steps": [
      "Identify the inputs and expected return value: Return a validator that raises a custom ValueError subclass for negative values.",
      "class NegativeValue(ValueError): pass",
      "def check(n):",
      "if n<0: raise NegativeValue('negative')",
      "return n",
      "return check",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Assertions and invariants": {
    "why": "assert checks developer assumptions and can be disabled with optimization. Do not use it for security or user input validation.",
    "how": "Assert the ordering before computing.",
    "steps": [
      "Identify the inputs and expected return value: Calculate the midpoint of ordered bounds using an assertion.",
      "assert lo<=hi",
      "return (lo+hi)/2",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Path manipulation": {
    "why": "pathlib separates path operations from raw string manipulation. PurePosixPath works without accessing the filesystem.",
    "how": "Use suffix, not split on every dot.",
    "steps": [
      "Identify the inputs and expected return value: Return the final extension of a POSIX path.",
      "from pathlib import PurePosixPath",
      "return PurePosixPath(s).suffix",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "CSV parsing": {
    "why": "CSV fields may contain delimiters inside quotes. csv.reader handles quoting rules that split cannot.",
    "how": "Use the standard parser.",
    "steps": [
      "Identify the inputs and expected return value: Parse one CSV record into fields.",
      "import csv",
      "return next(csv.reader([s]))",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "In-memory text streams": {
    "why": "StringIO behaves like a text file without disk access. Its cursor moves as you read or write.",
    "how": "Read the buffer with getvalue.",
    "steps": [
      "Identify the inputs and expected return value: Write each supplied line followed by a newline and return the resulting text.",
      "from io import StringIO",
      "f=StringIO()",
      "for line in lines: f.write(line+'\\n')",
      "return f.getvalue()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Binary encoding": {
    "why": "Strings contain Unicode characters; bytes contain integers from 0 to 255. UTF-8 uses variable-length encoding.",
    "how": "Encode before measuring.",
    "steps": [
      "Identify the inputs and expected return value: Return the UTF-8 byte length of text.",
      "return len(s.encode('utf-8'))",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Base64 transport encoding": {
    "why": "Base64 converts bytes to printable ASCII. It is encoding, not encryption.",
    "how": "Convert text to bytes first.",
    "steps": [
      "Identify the inputs and expected return value: Encode text as a Base64 string.",
      "import base64",
      "return base64.b64encode(s.encode()).decode('ascii')",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Cryptographic hashing": {
    "why": "SHA-256 produces a deterministic digest of bytes. It is not reversible and is not sufficient alone for password storage.",
    "how": "Hash encoded bytes and use hexdigest.",
    "steps": [
      "Identify the inputs and expected return value: Return the SHA-256 hex digest of text.",
      "import hashlib",
      "return hashlib.sha256(s.encode()).hexdigest()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Date arithmetic": {
    "why": "date subtraction returns a timedelta; its days attribute is an integer for date-only values.",
    "how": "Parse both dates and subtract in order.",
    "steps": [
      "Identify the inputs and expected return value: Return signed days between two ISO dates.",
      "from datetime import date",
      "return (date.fromisoformat(b)-date.fromisoformat(a)).days",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Time zone aware timestamps": {
    "why": "An aware datetime has a UTC offset. Convert with astimezone rather than replacing tzinfo, which changes interpretation.",
    "how": "Convert the instant to UTC.",
    "steps": [
      "Identify the inputs and expected return value: Convert an offset-aware ISO timestamp to UTC ISO text.",
      "from datetime import datetime,timezone",
      "return datetime.fromisoformat(s).astimezone(timezone.utc).isoformat()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Floating point tolerance": {
    "why": "Binary floating point cannot represent every decimal exactly. isclose compares using relative and absolute tolerances.",
    "how": "Disable relative tolerance explicitly.",
    "steps": [
      "Identify the inputs and expected return value: Compare readings with absolute tolerance 0.001 only.",
      "import math",
      "return math.isclose(a,b,rel_tol=0,abs_tol=0.001)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Rational arithmetic": {
    "why": "Fraction stores an exact rational number reduced to lowest terms. Construct from integers or strings to avoid floating point artifacts.",
    "how": "Let Fraction reduce the result.",
    "steps": [
      "Identify the inputs and expected return value: Add two fractions and return numerator and denominator.",
      "from fractions import Fraction",
      "r=Fraction(a,b)+Fraction(c,d)",
      "return r.numerator,r.denominator",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Integer bit flags": {
    "why": "Bitwise AND tests flags, OR sets them and AND with complement clears them. Flags should occupy distinct bit positions.",
    "how": "Invert the mask before AND.",
    "steps": [
      "Identify the inputs and expected return value: Clear the supplied bit mask from a permission integer.",
      "return flags & ~mask",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Seeded random generators": {
    "why": "A local Random instance isolates pseudorandom state. A seed makes a sequence reproducible, not cryptographically secure.",
    "how": "Copy before shuffling.",
    "steps": [
      "Identify the inputs and expected return value: Shuffle a copy reproducibly using a local seed.",
      "import random",
      "b=list(a)",
      "random.Random(seed).shuffle(b)",
      "return b",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Partial function application": {
    "why": "functools.partial binds some arguments and returns a callable accepting the remaining ones.",
    "how": "Bind the first argument of pow.",
    "steps": [
      "Identify the inputs and expected return value: Return a callable that raises a fixed base to a supplied exponent.",
      "from functools import partial",
      "return partial(pow,base)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Iterator chaining": {
    "why": "itertools.chain lazily traverses consecutive iterables without constructing a combined list.",
    "how": "Use chain.from_iterable.",
    "steps": [
      "Identify the inputs and expected return value: Return a lazy iterator over multiple batches.",
      "from itertools import chain",
      "return chain.from_iterable(batches)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Iterator grouping": {
    "why": "itertools.groupby groups consecutive equal keys, not all equal keys globally. Consume each group before advancing.",
    "how": "Count each consecutive group.",
    "steps": [
      "Identify the inputs and expected return value: Run-length encode consecutive values into value/count pairs.",
      "from itertools import groupby",
      "return [(k,sum(1 for _ in g)) for k,g in groupby(a)]",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Cartesian products": {
    "why": "itertools.product enumerates combinations by choosing one item from each input iterable.",
    "how": "Use product rather than zip.",
    "steps": [
      "Identify the inputs and expected return value: Return all shirt and size combinations.",
      "from itertools import product",
      "return list(product(colors,sizes))",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Bounded queues": {
    "why": "A deque with maxlen automatically discards the oldest element when appending to a full deque.",
    "how": "Set maxlen when constructing the deque.",
    "steps": [
      "Identify the inputs and expected return value: Return the last n events using a bounded deque.",
      "from collections import deque",
      "return list(deque(events,maxlen=n))",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Named tuple records": {
    "why": "namedtuple creates immutable tuple subclasses with named fields and positional access.",
    "how": "Define field names in namedtuple.",
    "steps": [
      "Identify the inputs and expected return value: Return an immutable coordinate record with x and y fields.",
      "from collections import namedtuple",
      "Point=namedtuple('Point','x y')",
      "return Point(x,y)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Default dictionaries": {
    "why": "defaultdict invokes a factory for missing keys accessed through indexing. get does not invoke the factory.",
    "how": "Use list as the missing-value factory.",
    "steps": [
      "Identify the inputs and expected return value: Build an index mapping each word to its positions.",
      "from collections import defaultdict",
      "out=defaultdict(list)",
      "for i,w in enumerate(words): out[w].append(i)",
      "return dict(out)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Binary packing": {
    "why": "struct converts numeric values into fixed-width binary representations. Explicit byte order makes formats portable.",
    "how": "Use > for big-endian and H for unsigned short.",
    "steps": [
      "Identify the inputs and expected return value: Encode an unsigned 16-bit integer in big-endian byte order.",
      "import struct",
      "return struct.pack('>H',n)",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  },
  "Context-local state": {
    "why": "ContextVar stores values per execution context, useful for request-local state in asynchronous programs. Reset using the token returned by set.",
    "how": "Reset the token in finally.",
    "steps": [
      "Identify the inputs and expected return value: Temporarily set a context variable and restore its prior value.",
      "from contextvars import ContextVar",
      "v=ContextVar('v',default='original')",
      "token=v.set(value)",
      "try: current=v.get()",
      "finally: v.reset(token)",
      "return current,v.get()",
      "Check the normal case and boundary cases using the supplied assertions."
    ]
  }
};
