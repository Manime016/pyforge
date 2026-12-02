export const batchFiveC = [
  {
    "id": "AI/ML-rectified-linear-activation",
    "track": "AI/ML",
    "level": 3,
    "title": "Rectified linear activation",
    "concept": "ReLU introduces nonlinearity by suppressing negative activations.",
    "example": "relu([-2,0,3])==[0,0,3]",
    "task": "Apply ReLU to a vector.",
    "starter": "def relu(xs):\n    pass",
    "hint": "ReLU introduces nonlinearity by suppressing negative activations.",
    "solution": "def relu(xs):\n    return [max(0,x) for x in xs]",
    "tests": "assert relu([-2,0,3])==[0,0,3]\nassert relu([])==[]",
    "question": "What is the principle behind rectified linear activation?",
    "options": [
      "ReLU introduces nonlinearity by suppressing negative activations.",
      "It guarantees perfect accuracy",
      "It removes all validation requirements"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-dense-layer-forward-pass",
    "track": "AI/ML",
    "level": 3,
    "title": "Dense layer forward pass",
    "concept": "A dense layer computes one weighted sum and bias per output neuron.",
    "example": "dense([2,3],[[1,2],[0,1]],[1,0])==[9,3]",
    "task": "Calculate outputs from input vector, output-major weight matrix and biases.",
    "starter": "def dense(x,w,b):\n    pass",
    "hint": "A dense layer computes one weighted sum and bias per output neuron.",
    "solution": "def dense(x,w,b):\n    return [sum(a*c for a,c in zip(x,row))+bias for row,bias in zip(w,b)]",
    "tests": "assert dense([2,3],[[1,2],[0,1]],[1,0])==[9,3]\nassert dense([1],[[2]],[0])==[2]",
    "question": "What is the principle behind dense layer forward pass?",
    "options": [
      "It guarantees perfect accuracy",
      "A dense layer computes one weighted sum and bias per output neuron.",
      "It removes all validation requirements"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-gradient-norm-clipping",
    "track": "AI/ML",
    "level": 3,
    "title": "Gradient norm clipping",
    "concept": "Norm clipping limits update magnitude without changing gradient direction.",
    "example": "clip([3,4],2.5)==[1.5,2]",
    "task": "Rescale a gradient vector if its Euclidean norm exceeds a positive limit.",
    "starter": "def clip(g,limit):\n    pass",
    "hint": "Norm clipping limits update magnitude without changing gradient direction.",
    "solution": "def clip(g,limit):\n    import math\n    norm=math.sqrt(sum(x*x for x in g))\n    return [x*limit/norm for x in g] if norm>limit else list(g)",
    "tests": "assert clip([3,4],2.5)==[1.5,2]\nassert clip([0,0],1)==[0,0]",
    "question": "What is the principle behind gradient norm clipping?",
    "options": [
      "Norm clipping limits update magnitude without changing gradient direction.",
      "It guarantees perfect accuracy",
      "It removes all validation requirements"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-mini-batch-iteration",
    "track": "AI/ML",
    "level": 3,
    "title": "Mini batch iteration",
    "concept": "Mini-batches balance gradient estimation and computational efficiency.",
    "example": "list(batches([1,2,3],2))==[[1,2],[3]]",
    "task": "Yield consecutive batches including the final partial batch.",
    "starter": "def batches(rows,size):\n    pass",
    "hint": "Mini-batches balance gradient estimation and computational efficiency.",
    "solution": "def batches(rows,size):\n    for i in range(0,len(rows),size):\n        yield rows[i:i+size]",
    "tests": "assert list(batches([1,2,3],2))==[[1,2],[3]]\nassert list(batches([],2))==[]",
    "question": "What is the principle behind mini batch iteration?",
    "options": [
      "It guarantees perfect accuracy",
      "Mini-batches balance gradient estimation and computational efficiency.",
      "It removes all validation requirements"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-bag-of-words-encoding",
    "track": "AI/ML",
    "level": 3,
    "title": "Bag of words encoding",
    "concept": "Bag-of-words represents token frequency but discards word order.",
    "example": "bow('Cat cat dog',['cat','dog','bird'])==[2,1,0]",
    "task": "Count lowercase whitespace-separated tokens in vocabulary order.",
    "starter": "def bow(text,vocab):\n    pass",
    "hint": "Bag-of-words represents token frequency but discards word order.",
    "solution": "def bow(text,vocab):\n    from collections import Counter\n    c=Counter(text.lower().split())\n    return [c[w] for w in vocab]",
    "tests": "assert bow('Cat cat dog',['cat','dog','bird'])==[2,1,0]\nassert bow('', ['cat'])==[0]",
    "question": "What is the principle behind bag of words encoding?",
    "options": [
      "Bag-of-words represents token frequency but discards word order.",
      "It guarantees perfect accuracy",
      "It removes all validation requirements"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-smoothed-inverse-document-frequency",
    "track": "AI/ML",
    "level": 3,
    "title": "Smoothed inverse document frequency",
    "concept": "IDF downweights terms occurring in many documents.",
    "example": "idf(10,10)==1",
    "task": "Calculate smoothed IDF for a term from document count and document frequency.",
    "starter": "def idf(n,df):\n    pass",
    "hint": "IDF downweights terms occurring in many documents.",
    "solution": "def idf(n,df):\n    import math\n    return math.log((1+n)/(1+df))+1",
    "tests": "assert idf(10,10)==1\nassert idf(10,1)>idf(10,5)",
    "question": "What is the principle behind smoothed inverse document frequency?",
    "options": [
      "It guarantees perfect accuracy",
      "IDF downweights terms occurring in many documents.",
      "It removes all validation requirements"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-token-bigram-extraction",
    "track": "AI/ML",
    "level": 3,
    "title": "Token bigram extraction",
    "concept": "Bigrams preserve local word order absent from unigram counts.",
    "example": "bigrams(['a','b','c'])==[('a','b'),('b','c')]",
    "task": "Return adjacent token pairs in order.",
    "starter": "def bigrams(tokens):\n    pass",
    "hint": "Bigrams preserve local word order absent from unigram counts.",
    "solution": "def bigrams(tokens):\n    return list(zip(tokens,tokens[1:]))",
    "tests": "assert bigrams(['a','b','c'])==[('a','b'),('b','c')]\nassert bigrams(['a'])==[]",
    "question": "What is the principle behind token bigram extraction?",
    "options": [
      "Bigrams preserve local word order absent from unigram counts.",
      "It guarantees perfect accuracy",
      "It removes all validation requirements"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-embedding-mean-pooling",
    "track": "AI/ML",
    "level": 3,
    "title": "Embedding mean pooling",
    "concept": "Mean pooling produces a fixed-dimensional representation of variable-length input.",
    "example": "pool([[1,3],[3,5]])==[2,4]",
    "task": "Average equal-dimensional token vectors; return empty list for no tokens.",
    "starter": "def pool(vectors):\n    pass",
    "hint": "Mean pooling produces a fixed-dimensional representation of variable-length input.",
    "solution": "def pool(vectors):\n    return [sum(col)/len(col) for col in zip(*vectors)]",
    "tests": "assert pool([[1,3],[3,5]])==[2,4]\nassert pool([])==[]",
    "question": "What is the principle behind embedding mean pooling?",
    "options": [
      "It guarantees perfect accuracy",
      "Mean pooling produces a fixed-dimensional representation of variable-length input.",
      "It removes all validation requirements"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-inference-feature-contract",
    "track": "AI/ML",
    "level": 3,
    "title": "Inference feature contract",
    "concept": "Inference must preserve the feature schema and order used during training.",
    "example": "features({'b':2,'a':1},['a','b'])==[1,2]",
    "task": "Validate exact feature keys and return values in training schema order.",
    "starter": "def features(payload,schema):\n    pass",
    "hint": "Inference must preserve the feature schema and order used during training.",
    "solution": "def features(payload,schema):\n    if set(payload)!=set(schema): raise ValueError('Feature mismatch')\n    return [payload[k] for k in schema]",
    "tests": "assert features({'b':2,'a':1},['a','b'])==[1,2]\nassert features({},[])==[]",
    "question": "What is the principle behind inference feature contract?",
    "options": [
      "Inference must preserve the feature schema and order used during training.",
      "It guarantees perfect accuracy",
      "It removes all validation requirements"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-population-stability-index",
    "track": "AI/ML",
    "level": 3,
    "title": "Population stability index",
    "concept": "PSI measures distribution shift across fixed bins; it does not directly measure model accuracy.",
    "example": "psi([0.5,0.5],[0.5,0.5])==0",
    "task": "Compute PSI from equal-length strictly positive reference and current proportions.",
    "starter": "def psi(reference,current):\n    pass",
    "hint": "PSI measures distribution shift across fixed bins; it does not directly measure model accuracy.",
    "solution": "def psi(reference,current):\n    import math\n    return sum((b-a)*math.log(b/a) for a,b in zip(reference,current))",
    "tests": "assert psi([0.5,0.5],[0.5,0.5])==0\nassert psi([0.5,0.5],[0.8,0.2])>0",
    "question": "What is the principle behind population stability index?",
    "options": [
      "It guarantees perfect accuracy",
      "PSI measures distribution shift across fixed bins; it does not directly measure model accuracy.",
      "It removes all validation requirements"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-model-rollout-assignment",
    "track": "AI/ML",
    "level": 3,
    "title": "Model rollout assignment",
    "concept": "Stable hashing supports consistent canary assignment without storing per-user decisions.",
    "example": "rollout('u',0)=='baseline'",
    "task": "Assign a stable percentage of user identifiers to a candidate model using SHA256.",
    "starter": "def rollout(user,percent):\n    pass",
    "hint": "Stable hashing supports consistent canary assignment without storing per-user decisions.",
    "solution": "def rollout(user,percent):\n    import hashlib\n    bucket=int(hashlib.sha256(user.encode()).hexdigest(),16)%100\n    return 'candidate' if bucket<percent else 'baseline'",
    "tests": "assert rollout('u',0)=='baseline'\nassert rollout('u',100)=='candidate'\nassert rollout('u',50)==rollout('u',50)",
    "question": "What is the principle behind model rollout assignment?",
    "options": [
      "Stable hashing supports consistent canary assignment without storing per-user decisions.",
      "It guarantees perfect accuracy",
      "It removes all validation requirements"
    ],
    "answer": 0,
    "packages": []
  }
];
export const batchFiveCGuides = {
  "Rectified linear activation": {
    "why": "ReLU introduces nonlinearity by suppressing negative activations.",
    "how": "Apply ReLU to a vector.",
    "steps": [
      "ReLU introduces nonlinearity by suppressing negative activations.",
      "return [max(0,x) for x in xs]",
      "Run the assertions and trace the output."
    ]
  },
  "Dense layer forward pass": {
    "why": "A dense layer computes one weighted sum and bias per output neuron.",
    "how": "Calculate outputs from input vector, output-major weight matrix and biases.",
    "steps": [
      "A dense layer computes one weighted sum and bias per output neuron.",
      "return [sum(a*c for a,c in zip(x,row))+bias for row,bias in zip(w,b)]",
      "Run the assertions and trace the output."
    ]
  },
  "Gradient norm clipping": {
    "why": "Norm clipping limits update magnitude without changing gradient direction.",
    "how": "Rescale a gradient vector if its Euclidean norm exceeds a positive limit.",
    "steps": [
      "Norm clipping limits update magnitude without changing gradient direction.",
      "import math",
      "norm=math.sqrt(sum(x*x for x in g))",
      "return [x*limit/norm for x in g] if norm>limit else list(g)",
      "Run the assertions and trace the output."
    ]
  },
  "Mini batch iteration": {
    "why": "Mini-batches balance gradient estimation and computational efficiency.",
    "how": "Yield consecutive batches including the final partial batch.",
    "steps": [
      "Mini-batches balance gradient estimation and computational efficiency.",
      "for i in range(0,len(rows),size):",
      "yield rows[i:i+size]",
      "Run the assertions and trace the output."
    ]
  },
  "Bag of words encoding": {
    "why": "Bag-of-words represents token frequency but discards word order.",
    "how": "Count lowercase whitespace-separated tokens in vocabulary order.",
    "steps": [
      "Bag-of-words represents token frequency but discards word order.",
      "from collections import Counter",
      "c=Counter(text.lower().split())",
      "return [c[w] for w in vocab]",
      "Run the assertions and trace the output."
    ]
  },
  "Smoothed inverse document frequency": {
    "why": "IDF downweights terms occurring in many documents.",
    "how": "Calculate smoothed IDF for a term from document count and document frequency.",
    "steps": [
      "IDF downweights terms occurring in many documents.",
      "import math",
      "return math.log((1+n)/(1+df))+1",
      "Run the assertions and trace the output."
    ]
  },
  "Token bigram extraction": {
    "why": "Bigrams preserve local word order absent from unigram counts.",
    "how": "Return adjacent token pairs in order.",
    "steps": [
      "Bigrams preserve local word order absent from unigram counts.",
      "return list(zip(tokens,tokens[1:]))",
      "Run the assertions and trace the output."
    ]
  },
  "Embedding mean pooling": {
    "why": "Mean pooling produces a fixed-dimensional representation of variable-length input.",
    "how": "Average equal-dimensional token vectors; return empty list for no tokens.",
    "steps": [
      "Mean pooling produces a fixed-dimensional representation of variable-length input.",
      "return [sum(col)/len(col) for col in zip(*vectors)]",
      "Run the assertions and trace the output."
    ]
  },
  "Inference feature contract": {
    "why": "Inference must preserve the feature schema and order used during training.",
    "how": "Validate exact feature keys and return values in training schema order.",
    "steps": [
      "Inference must preserve the feature schema and order used during training.",
      "if set(payload)!=set(schema): raise ValueError('Feature mismatch')",
      "return [payload[k] for k in schema]",
      "Run the assertions and trace the output."
    ]
  },
  "Population stability index": {
    "why": "PSI measures distribution shift across fixed bins; it does not directly measure model accuracy.",
    "how": "Compute PSI from equal-length strictly positive reference and current proportions.",
    "steps": [
      "PSI measures distribution shift across fixed bins; it does not directly measure model accuracy.",
      "import math",
      "return sum((b-a)*math.log(b/a) for a,b in zip(reference,current))",
      "Run the assertions and trace the output."
    ]
  },
  "Model rollout assignment": {
    "why": "Stable hashing supports consistent canary assignment without storing per-user decisions.",
    "how": "Assign a stable percentage of user identifiers to a candidate model using SHA256.",
    "steps": [
      "Stable hashing supports consistent canary assignment without storing per-user decisions.",
      "import hashlib",
      "bucket=int(hashlib.sha256(user.encode()).hexdigest(),16)%100",
      "return 'candidate' if bucket<percent else 'baseline'",
      "Run the assertions and trace the output."
    ]
  }
};
