export const batchFiveA = [
  {
    "id": "AI/ML-binary-cross-entropy",
    "track": "AI/ML",
    "level": 3,
    "title": "Binary cross entropy",
    "concept": "Cross entropy penalizes confident incorrect predictions.",
    "example": "abs(loss([1,0],[0.5,0.5])-0.69314718056)<1e-9",
    "task": "Compute mean binary cross entropy for probabilities strictly between zero and one.",
    "starter": "def loss(y,p):\n    pass",
    "hint": "Cross entropy penalizes confident incorrect predictions.",
    "solution": "def loss(y,p):\n    import math\n    return -sum(a*math.log(b)+(1-a)*math.log1p(-b) for a,b in zip(y,p))/len(y)",
    "tests": "assert abs(loss([1,0],[0.5,0.5])-0.69314718056)<1e-9\nassert loss([1],[0.9])<loss([1],[0.1])",
    "question": "Which statement describes this technique?",
    "options": [
      "Cross entropy penalizes confident incorrect predictions.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-l2-regularization-penalty",
    "track": "AI/ML",
    "level": 3,
    "title": "L2 regularization penalty",
    "concept": "L2 discourages excessively large coefficients.",
    "example": "penalty([3,4],0.1)==2.5",
    "task": "Compute lambda times the sum of squared weights.",
    "starter": "def penalty(w,lam):\n    pass",
    "hint": "L2 discourages excessively large coefficients.",
    "solution": "def penalty(w,lam):\n    return lam*sum(x*x for x in w)",
    "tests": "assert penalty([3,4],0.1)==2.5\nassert penalty([],1)==0",
    "question": "Which statement describes this technique?",
    "options": [
      "L2 discourages excessively large coefficients.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-l1-regularization-penalty",
    "track": "AI/ML",
    "level": 3,
    "title": "L1 regularization penalty",
    "concept": "L1 can encourage sparse coefficients.",
    "example": "penalty([-2,3],2)==10",
    "task": "Compute lambda times the sum of absolute weights.",
    "starter": "def penalty(w,lam):\n    pass",
    "hint": "L1 can encourage sparse coefficients.",
    "solution": "def penalty(w,lam):\n    return lam*sum(abs(x) for x in w)",
    "tests": "assert penalty([-2,3],2)==10\nassert penalty([],1)==0",
    "question": "Which statement describes this technique?",
    "options": [
      "L1 can encourage sparse coefficients.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-stratified-fold-allocation",
    "track": "AI/ML",
    "level": 3,
    "title": "Stratified fold allocation",
    "concept": "Stratification helps preserve class proportions across evaluation folds.",
    "example": "folds([0,0,1,1],2)==[[0,2],[1,3]]",
    "task": "Distribute sample indices of each class round-robin across k folds.",
    "starter": "def folds(y,k):\n    pass",
    "hint": "Stratification helps preserve class proportions across evaluation folds.",
    "solution": "def folds(y,k):\n    out=[[] for _ in range(k)]\n    counts={}\n    for i,label in enumerate(y):\n        n=counts.get(label,0)\n        out[n%k].append(i)\n        counts[label]=n+1\n    return out",
    "tests": "assert folds([0,0,1,1],2)==[[0,2],[1,3]]\nassert folds([],2)==[[],[]]",
    "question": "Which statement describes this technique?",
    "options": [
      "Stratification helps preserve class proportions across evaluation folds.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-cosine-similarity",
    "track": "AI/ML",
    "level": 3,
    "title": "Cosine similarity",
    "concept": "Cosine similarity measures direction rather than magnitude.",
    "example": "cosine([1,0],[0,1])==0",
    "task": "Compute cosine similarity of equal-length nonzero vectors.",
    "starter": "def cosine(a,b):\n    pass",
    "hint": "Cosine similarity measures direction rather than magnitude.",
    "solution": "def cosine(a,b):\n    import math\n    return sum(x*y for x,y in zip(a,b))/(math.sqrt(sum(x*x for x in a))*math.sqrt(sum(y*y for y in b)))",
    "tests": "assert cosine([1,0],[0,1])==0\nassert cosine([1,0],[-1,0])==-1",
    "question": "Which statement describes this technique?",
    "options": [
      "Cosine similarity measures direction rather than magnitude.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-centroid-recomputation",
    "track": "AI/ML",
    "level": 3,
    "title": "Centroid recomputation",
    "concept": "K-means updates each center to the mean of assigned observations.",
    "example": "centroids([1,3,9],[0,0,1],[0,10])==[2,9]",
    "task": "Recompute scalar cluster means while retaining empty cluster centers.",
    "starter": "def centroids(xs,labels,old):\n    pass",
    "hint": "K-means updates each center to the mean of assigned observations.",
    "solution": "def centroids(xs,labels,old):\n    groups=[[] for _ in old]\n    for x,k in zip(xs,labels): groups[k].append(x)\n    return [sum(g)/len(g) if g else old[i] for i,g in enumerate(groups)]",
    "tests": "assert centroids([1,3,9],[0,0,1],[0,10])==[2,9]\nassert centroids([],[],[2])==[2]",
    "question": "Which statement describes this technique?",
    "options": [
      "K-means updates each center to the mean of assigned observations.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-shannon-class-entropy",
    "track": "AI/ML",
    "level": 3,
    "title": "Shannon class entropy",
    "concept": "Entropy quantifies uncertainty in a class distribution.",
    "example": "entropy([0,1])==1",
    "task": "Compute base-two entropy of nonempty class labels.",
    "starter": "def entropy(y):\n    pass",
    "hint": "Entropy quantifies uncertainty in a class distribution.",
    "solution": "def entropy(y):\n    from collections import Counter\n    import math\n    return -sum((n/len(y))*math.log2(n/len(y)) for n in Counter(y).values())",
    "tests": "assert entropy([0,1])==1\nassert entropy([1,1])==0",
    "question": "Which statement describes this technique?",
    "options": [
      "Entropy quantifies uncertainty in a class distribution.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-decision-tree-information-gain",
    "track": "AI/ML",
    "level": 3,
    "title": "Decision tree information gain",
    "concept": "Information gain rewards splits that reduce uncertainty.",
    "example": "gain(1,(2,0),(2,0))==1",
    "task": "Calculate parent entropy minus weighted child entropies.",
    "starter": "def gain(parent,left,right):\n    pass",
    "hint": "Information gain rewards splits that reduce uncertainty.",
    "solution": "def gain(parent,left,right):\n    return parent-(left[0]*left[1]+right[0]*right[1])/(left[0]+right[0])",
    "tests": "assert gain(1,(2,0),(2,0))==1\nassert gain(1,(2,1),(2,1))==0",
    "question": "Which statement describes this technique?",
    "options": [
      "Information gain rewards splits that reduce uncertainty.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-classification-threshold-tuning",
    "track": "AI/ML",
    "level": 3,
    "title": "Classification threshold tuning",
    "concept": "Changing the threshold changes the balance between false positives and false negatives.",
    "example": "classify([0.2,0.5,0.8],0.5)==[0,1,1]",
    "task": "Convert probability scores to labels at a supplied threshold.",
    "starter": "def classify(scores,t):\n    pass",
    "hint": "Changing the threshold changes the balance between false positives and false negatives.",
    "solution": "def classify(scores,t):\n    return [int(s>=t) for s in scores]",
    "tests": "assert classify([0.2,0.5,0.8],0.5)==[0,1,1]\nassert classify([],0.5)==[]",
    "question": "Which statement describes this technique?",
    "options": [
      "Changing the threshold changes the balance between false positives and false negatives.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "AI/ML-balanced-accuracy-metric",
    "track": "AI/ML",
    "level": 3,
    "title": "Balanced accuracy metric",
    "concept": "Balanced accuracy weights both classes equally even when prevalence differs.",
    "example": "balanced_accuracy(90,10,5,5)==0.7",
    "task": "Average sensitivity and specificity from nonzero class totals.",
    "starter": "def balanced_accuracy(tn,fp,fn,tp):\n    pass",
    "hint": "Balanced accuracy weights both classes equally even when prevalence differs.",
    "solution": "def balanced_accuracy(tn,fp,fn,tp):\n    return (tp/(tp+fn)+tn/(tn+fp))/2",
    "tests": "assert balanced_accuracy(90,10,5,5)==0.7\nassert balanced_accuracy(1,0,0,1)==1",
    "question": "Which statement describes this technique?",
    "options": [
      "Balanced accuracy weights both classes equally even when prevalence differs.",
      "It guarantees perfect predictions",
      "It eliminates the need for evaluation"
    ],
    "answer": 0,
    "packages": []
  }
];
export const batchFiveAGuides = {
  "Binary cross entropy": {
    "why": "Cross entropy penalizes confident incorrect predictions.",
    "how": "Compute mean binary cross entropy for probabilities strictly between zero and one.",
    "steps": [
      "Cross entropy penalizes confident incorrect predictions.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "L2 regularization penalty": {
    "why": "L2 discourages excessively large coefficients.",
    "how": "Compute lambda times the sum of squared weights.",
    "steps": [
      "L2 discourages excessively large coefficients.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "L1 regularization penalty": {
    "why": "L1 can encourage sparse coefficients.",
    "how": "Compute lambda times the sum of absolute weights.",
    "steps": [
      "L1 can encourage sparse coefficients.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Stratified fold allocation": {
    "why": "Stratification helps preserve class proportions across evaluation folds.",
    "how": "Distribute sample indices of each class round-robin across k folds.",
    "steps": [
      "Stratification helps preserve class proportions across evaluation folds.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Cosine similarity": {
    "why": "Cosine similarity measures direction rather than magnitude.",
    "how": "Compute cosine similarity of equal-length nonzero vectors.",
    "steps": [
      "Cosine similarity measures direction rather than magnitude.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Centroid recomputation": {
    "why": "K-means updates each center to the mean of assigned observations.",
    "how": "Recompute scalar cluster means while retaining empty cluster centers.",
    "steps": [
      "K-means updates each center to the mean of assigned observations.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Shannon class entropy": {
    "why": "Entropy quantifies uncertainty in a class distribution.",
    "how": "Compute base-two entropy of nonempty class labels.",
    "steps": [
      "Entropy quantifies uncertainty in a class distribution.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Decision tree information gain": {
    "why": "Information gain rewards splits that reduce uncertainty.",
    "how": "Calculate parent entropy minus weighted child entropies.",
    "steps": [
      "Information gain rewards splits that reduce uncertainty.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Classification threshold tuning": {
    "why": "Changing the threshold changes the balance between false positives and false negatives.",
    "how": "Convert probability scores to labels at a supplied threshold.",
    "steps": [
      "Changing the threshold changes the balance between false positives and false negatives.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  },
  "Balanced accuracy metric": {
    "why": "Balanced accuracy weights both classes equally even when prevalence differs.",
    "how": "Average sensitivity and specificity from nonzero class totals.",
    "steps": [
      "Balanced accuracy weights both classes equally even when prevalence differs.",
      "Implement the calculation using the supplied inputs.",
      "Check the boundary cases against the assertions."
    ]
  }
};
