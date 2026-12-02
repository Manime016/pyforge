export const batchFiveB = [
  {
    "id": "AI/ML-bootstrap-sample-indices",
    "track": "AI/ML",
    "level": 3,
    "title": "Bootstrap sample indices",
    "concept": "Bagging trains models on bootstrap samples to reduce variance.",
    "example": "len(bootstrap(5,2))==5",
    "task": "Generate n reproducible indices sampled with replacement.",
    "starter": "def bootstrap(n,seed):\n    pass",
    "hint": "Bagging trains models on bootstrap samples to reduce variance.",
    "solution": "def bootstrap(n,seed):\n    import random\n    r=random.Random(seed)\n    return [r.randrange(n) for _ in range(n)]",
    "tests": "assert len(bootstrap(5,2))==5\nassert bootstrap(5,2)==bootstrap(5,2)\nassert bootstrap(0,2)==[]",
    "question": "What is the principle behind bootstrap sample indices?",
    "options": [
      "Bagging trains models on bootstrap samples to reduce variance.",
      "It guarantees zero test error",
      "It makes validation unnecessary"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-ensemble-majority-voting",
    "track": "AI/ML",
    "level": 3,
    "title": "Ensemble majority voting",
    "concept": "Hard voting combines predicted labels rather than probabilities.",
    "example": "vote([[0,1],[1,1],[1,0]])==[1,1]",
    "task": "Combine nonempty model predictions using majority vote per sample; ties follow first model.",
    "starter": "def vote(models):\n    pass",
    "hint": "Hard voting combines predicted labels rather than probabilities.",
    "solution": "def vote(models):\n    from collections import Counter\n    return [Counter(col).most_common(1)[0][0] for col in zip(*models)]",
    "tests": "assert vote([[0,1],[1,1],[1,0]])==[1,1]\nassert vote([[0],[1]])==[0]",
    "question": "What is the principle behind ensemble majority voting?",
    "options": [
      "It guarantees zero test error",
      "Hard voting combines predicted labels rather than probabilities.",
      "It makes validation unnecessary"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-ensemble-probability-averaging",
    "track": "AI/ML",
    "level": 3,
    "title": "Ensemble probability averaging",
    "concept": "Soft voting averages probabilities before selecting a class.",
    "example": "average([[0.2,0.8],[0.8,0.2]])==[0.5,0.5]",
    "task": "Average model probability vectors per sample.",
    "starter": "def average(models):\n    pass",
    "hint": "Soft voting averages probabilities before selecting a class.",
    "solution": "def average(models):\n    return [sum(col)/len(col) for col in zip(*models)]",
    "tests": "assert average([[0.2,0.8],[0.8,0.2]])==[0.5,0.5]\nassert average([[0.3]])==[0.3]",
    "question": "What is the principle behind ensemble probability averaging?",
    "options": [
      "Soft voting averages probabilities before selecting a class.",
      "It guarantees zero test error",
      "It makes validation unnecessary"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-polynomial-feature-expansion",
    "track": "AI/ML",
    "level": 3,
    "title": "Polynomial feature expansion",
    "concept": "Polynomial features let linear models represent nonlinear relationships.",
    "example": "powers(2,3)==[2,4,8]",
    "task": "Generate powers one through degree for a scalar feature.",
    "starter": "def powers(x,degree):\n    pass",
    "hint": "Polynomial features let linear models represent nonlinear relationships.",
    "solution": "def powers(x,degree):\n    return [x**i for i in range(1,degree+1)]",
    "tests": "assert powers(2,3)==[2,4,8]\nassert powers(3,0)==[]",
    "question": "What is the principle behind polynomial feature expansion?",
    "options": [
      "It guarantees zero test error",
      "Polynomial features let linear models represent nonlinear relationships.",
      "It makes validation unnecessary"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-feature-variance-filtering",
    "track": "AI/ML",
    "level": 3,
    "title": "Feature variance filtering",
    "concept": "Constant features contain no variation to explain differences between samples.",
    "example": "varying([[1,2,3],[1,4,3]])==[1]",
    "task": "Return indices of nonconstant columns in rectangular nonempty data.",
    "starter": "def varying(rows):\n    pass",
    "hint": "Constant features contain no variation to explain differences between samples.",
    "solution": "def varying(rows):\n    return [i for i,col in enumerate(zip(*rows)) if len(set(col))>1]",
    "tests": "assert varying([[1,2,3],[1,4,3]])==[1]\nassert varying([[1,2]])==[]",
    "question": "What is the principle behind feature variance filtering?",
    "options": [
      "Constant features contain no variation to explain differences between samples.",
      "It guarantees zero test error",
      "It makes validation unnecessary"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-pearson-feature-correlation",
    "track": "AI/ML",
    "level": 3,
    "title": "Pearson feature correlation",
    "concept": "Pearson correlation measures linear association, not causation.",
    "example": "abs(corr([1,2,3],[2,4,6])-1)<1e-9",
    "task": "Calculate Pearson correlation for equal-length nonconstant vectors.",
    "starter": "def corr(a,b):\n    pass",
    "hint": "Pearson correlation measures linear association, not causation.",
    "solution": "def corr(a,b):\n    import math\n    ma=sum(a)/len(a); mb=sum(b)/len(b)\n    x=[v-ma for v in a]; y=[v-mb for v in b]\n    return sum(u*v for u,v in zip(x,y))/math.sqrt(sum(u*u for u in x)*sum(v*v for v in y))",
    "tests": "assert abs(corr([1,2,3],[2,4,6])-1)<1e-9\nassert abs(corr([1,2,3],[3,2,1])+1)<1e-9",
    "question": "What is the principle behind pearson feature correlation?",
    "options": [
      "It guarantees zero test error",
      "Pearson correlation measures linear association, not causation.",
      "It makes validation unnecessary"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-roc-pairwise-auc",
    "track": "AI/ML",
    "level": 3,
    "title": "ROC pairwise AUC",
    "concept": "AUC measures ranking quality across thresholds; both classes must be present.",
    "example": "auc([0.9],[0.1])==1",
    "task": "Compute binary ROC AUC by comparing positive and negative scores, counting ties as half.",
    "starter": "def auc(pos,neg):\n    pass",
    "hint": "AUC measures ranking quality across thresholds; both classes must be present.",
    "solution": "def auc(pos,neg):\n    return sum(1 if p>n else 0.5 if p==n else 0 for p in pos for n in neg)/(len(pos)*len(neg))",
    "tests": "assert auc([0.9],[0.1])==1\nassert auc([0.5],[0.5])==0.5\nassert auc([0.1],[0.9])==0",
    "question": "What is the principle behind roc pairwise auc?",
    "options": [
      "AUC measures ranking quality across thresholds; both classes must be present.",
      "It guarantees zero test error",
      "It makes validation unnecessary"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-brier-probability-score",
    "track": "AI/ML",
    "level": 3,
    "title": "Brier probability score",
    "concept": "The Brier score evaluates probabilistic predictions; smaller is better.",
    "example": "brier([0,1],[0,1])==0",
    "task": "Compute mean squared probability error for binary labels.",
    "starter": "def brier(y,p):\n    pass",
    "hint": "The Brier score evaluates probabilistic predictions; smaller is better.",
    "solution": "def brier(y,p):\n    return sum((a-b)**2 for a,b in zip(y,p))/len(y)",
    "tests": "assert brier([0,1],[0,1])==0\nassert brier([0,1],[1,0])==1\nassert brier([0,1],[0.5,0.5])==0.25",
    "question": "What is the principle behind brier probability score?",
    "options": [
      "It guarantees zero test error",
      "The Brier score evaluates probabilistic predictions; smaller is better.",
      "It makes validation unnecessary"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "AI/ML-early-stopping-checkpoint",
    "track": "AI/ML",
    "level": 3,
    "title": "Early stopping checkpoint",
    "concept": "Validation loss selects a checkpoint independently of training loss.",
    "example": "checkpoint([4,2,3])==1",
    "task": "Return the earliest epoch index with minimum validation loss.",
    "starter": "def checkpoint(losses):\n    pass",
    "hint": "Validation loss selects a checkpoint independently of training loss.",
    "solution": "def checkpoint(losses):\n    return min(range(len(losses)),key=lambda i:losses[i])",
    "tests": "assert checkpoint([4,2,3])==1\nassert checkpoint([1,1,2])==0",
    "question": "What is the principle behind early stopping checkpoint?",
    "options": [
      "Validation loss selects a checkpoint independently of training loss.",
      "It guarantees zero test error",
      "It makes validation unnecessary"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-learning-rate-step-decay",
    "track": "AI/ML",
    "level": 3,
    "title": "Learning rate step decay",
    "concept": "Step decay reduces update size at fixed training intervals.",
    "example": "rate(0.1,0,5,0.5)==0.1",
    "task": "Calculate learning rate after completed decay intervals.",
    "starter": "def rate(initial,epoch,interval,factor):\n    pass",
    "hint": "Step decay reduces update size at fixed training intervals.",
    "solution": "def rate(initial,epoch,interval,factor):\n    return initial*factor**(epoch//interval)",
    "tests": "assert rate(0.1,0,5,0.5)==0.1\nassert rate(0.1,10,5,0.5)==0.025",
    "question": "What is the principle behind learning rate step decay?",
    "options": [
      "It guarantees zero test error",
      "Step decay reduces update size at fixed training intervals.",
      "It makes validation unnecessary"
    ],
    "answer": 1,
    "packages": []
  }
];
export const batchFiveBGuides = {
  "Bootstrap sample indices": {
    "why": "Bagging trains models on bootstrap samples to reduce variance.",
    "how": "Generate n reproducible indices sampled with replacement.",
    "steps": [
      "Bagging trains models on bootstrap samples to reduce variance.",
      "import random",
      "r=random.Random(seed)",
      "return [r.randrange(n) for _ in range(n)]",
      "Run the assertions and explain the result."
    ]
  },
  "Ensemble majority voting": {
    "why": "Hard voting combines predicted labels rather than probabilities.",
    "how": "Combine nonempty model predictions using majority vote per sample; ties follow first model.",
    "steps": [
      "Hard voting combines predicted labels rather than probabilities.",
      "from collections import Counter",
      "return [Counter(col).most_common(1)[0][0] for col in zip(*models)]",
      "Run the assertions and explain the result."
    ]
  },
  "Ensemble probability averaging": {
    "why": "Soft voting averages probabilities before selecting a class.",
    "how": "Average model probability vectors per sample.",
    "steps": [
      "Soft voting averages probabilities before selecting a class.",
      "return [sum(col)/len(col) for col in zip(*models)]",
      "Run the assertions and explain the result."
    ]
  },
  "Polynomial feature expansion": {
    "why": "Polynomial features let linear models represent nonlinear relationships.",
    "how": "Generate powers one through degree for a scalar feature.",
    "steps": [
      "Polynomial features let linear models represent nonlinear relationships.",
      "return [x**i for i in range(1,degree+1)]",
      "Run the assertions and explain the result."
    ]
  },
  "Feature variance filtering": {
    "why": "Constant features contain no variation to explain differences between samples.",
    "how": "Return indices of nonconstant columns in rectangular nonempty data.",
    "steps": [
      "Constant features contain no variation to explain differences between samples.",
      "return [i for i,col in enumerate(zip(*rows)) if len(set(col))>1]",
      "Run the assertions and explain the result."
    ]
  },
  "Pearson feature correlation": {
    "why": "Pearson correlation measures linear association, not causation.",
    "how": "Calculate Pearson correlation for equal-length nonconstant vectors.",
    "steps": [
      "Pearson correlation measures linear association, not causation.",
      "import math",
      "ma=sum(a)/len(a); mb=sum(b)/len(b)",
      "x=[v-ma for v in a]; y=[v-mb for v in b]",
      "return sum(u*v for u,v in zip(x,y))/math.sqrt(sum(u*u for u in x)*sum(v*v for v in y))",
      "Run the assertions and explain the result."
    ]
  },
  "ROC pairwise AUC": {
    "why": "AUC measures ranking quality across thresholds; both classes must be present.",
    "how": "Compute binary ROC AUC by comparing positive and negative scores, counting ties as half.",
    "steps": [
      "AUC measures ranking quality across thresholds; both classes must be present.",
      "return sum(1 if p>n else 0.5 if p==n else 0 for p in pos for n in neg)/(len(pos)*len(neg))",
      "Run the assertions and explain the result."
    ]
  },
  "Brier probability score": {
    "why": "The Brier score evaluates probabilistic predictions; smaller is better.",
    "how": "Compute mean squared probability error for binary labels.",
    "steps": [
      "The Brier score evaluates probabilistic predictions; smaller is better.",
      "return sum((a-b)**2 for a,b in zip(y,p))/len(y)",
      "Run the assertions and explain the result."
    ]
  },
  "Early stopping checkpoint": {
    "why": "Validation loss selects a checkpoint independently of training loss.",
    "how": "Return the earliest epoch index with minimum validation loss.",
    "steps": [
      "Validation loss selects a checkpoint independently of training loss.",
      "return min(range(len(losses)),key=lambda i:losses[i])",
      "Run the assertions and explain the result."
    ]
  },
  "Learning rate step decay": {
    "why": "Step decay reduces update size at fixed training intervals.",
    "how": "Calculate learning rate after completed decay intervals.",
    "steps": [
      "Step decay reduces update size at fixed training intervals.",
      "return initial*factor**(epoch//interval)",
      "Run the assertions and explain the result."
    ]
  }
};
