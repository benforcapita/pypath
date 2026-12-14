export const guides = [
  {
    title: 'Read a program like Python',
    walkthrough:
      'Draw a table with one row per line and a column per variable. When you see =, evaluate the right side using the current row, then update the name on the left. This explains why x = x + 1 works even though it would be impossible as an algebra equation.',
    code: `x = 2\ncopy = x\nx = x + 1\nprint(copy, x)  # 2 3`,
    experiment:
      'Change the initial 2 to "2". Read the last line of the error first: TypeError names the incompatible operation. Find the line in main.py, then decide whether you intended addition or joining text.',
  },
  {
    title: 'Trace a function call',
    walkthrough:
      'Calling total(3) creates a local n equal to 3. At the end of the three loop passes, result is 1, 3 and 6. The return runs once after all passes. A function reaching the end without returning gives its caller None.',
    code: `def total(n):\n    result = 0\n    for i in range(1, n + 1):\n        result += i\n    return result\n\nprint(total(3))`,
    experiment:
      'Indent return by four more spaces. What does total(3) produce now? Try total(0) and explain why the return is never reached.',
  },
  {
    title: 'Names, objects and mutations',
    walkthrough:
      'Choose a list for ordered records, a tuple for fixed fields, a set for uniqueness or a dictionary for lookup. Assigning a second name to a list does not copy the list. Mutating that shared object is visible through either name.',
    code: `cart = ["tea"]\nother = cart\nsnapshot = cart.copy()\nother.append("milk")\nprint(cart, snapshot)`,
    experiment:
      'Replace "tea" with a nested list and append to cart[0]. A shallow copy protects only the outer container. When might a deep copy be necessary?',
  },
  {
    title: 'Keep data boundaries small',
    walkthrough:
      'A practical import pipeline has three jobs: read bytes or text, validate the shape, and compute a result. Separate them so the last two can run against tiny fixtures. In an HTTP client, handle timeouts and non-success status codes before decoding JSON.',
    code: `import json\n\ndef parse_count(text):\n    data = json.loads(text)\n    return int(data["count"])\n\nassert parse_count('{"count":"3"}') == 3`,
    experiment:
      'Try {}, broken JSON and a count of "many". Identify the exception type for each. Decide whether each case should be rejected or replaced with a default.',
  },
  {
    title: 'Design behavior before storage',
    walkthrough:
      'Write the calls a user should be able to make before implementing the class. A good interface hides details that may change. Here, callers only depend on add and total, so you can replace the list with a running sum without changing the caller.',
    code: `class Ledger:\n    def __init__(self):\n        self.entries = []\n    def add(self, amount):\n        self.entries.append(amount)\n    def total(self):\n        return sum(self.entries)\n\nbook = Ledger()\nbook.add(5)\nassert book.total() == 5`,
    experiment:
      'Create two ledgers and verify that an entry in one never changes the other. Then optimize total() to constant time while keeping the same test.',
  },
  {
    title: 'Explain a solution in an interview',
    walkthrough:
      'Start by stating assumptions. For duplicate detection, can values repeat and are they hashable? Comparing every pair works but may examine n(n-1)/2 pairs. Instead, keep a set of values already visited. Before each iteration, seen represents exactly the prefix before the current element.',
    code: `def repeats(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False`,
    experiment:
      'Trace [4, 7, 4] and []. Explain why adding before checking breaks the invariant. State the expected O(n) time and O(n) space trade-off aloud.',
  },
  {
    title: 'Audit before you analyze',
    walkthrough:
      'Write down the unit of each row, the unique identifier and the meaning of missing values. Two purchases by one person are two observations, but duplicating an order ID should not double revenue. Choose how to handle duplicate IDs before calculating totals.',
    code: `orders = [(1, 10), (2, None), (1, 10)]\nby_id = dict(orders)\nvalid = [v for v in by_id.values() if v is not None]\nprint(len(orders), len(by_id), sum(valid))`,
    experiment:
      'Change the last amount to 90. dict silently keeps the last value. Add a check that reports conflicting records rather than silently overwriting them.',
  },
  {
    title: 'Train a model end to end',
    walkthrough:
      'Start with a prediction of zero. Every pass predicts y from x, measures the average squared error gradient on the training set and adjusts a shared weight. The final input 4 was not used in training. Predicting 8 is evidence of generalization here, not proof on a real population.',
    code: `train = [(1, 2), (2, 4), (3, 6)]\nw = 0.0\nfor epoch in range(40):\n    grad = sum(2*(w*x-y)*x for x,y in train)/len(train)\n    w -= 0.05 * grad\nprint(round(w, 3), round(w * 4, 3))`,
    experiment:
      'Compare rates 0.001, 0.05 and 0.5. Log the first five weights. Which rate diverges? Change the labels to follow y = 2x + 3 and explain why a bias is necessary.',
  },
  {
    title: 'Follow one token through a transformer',
    walkthrough:
      'Token IDs select embeddings. Position information distinguishes order. Each attention head projects representations into queries, keys and values. Similarity scores divided by the square root of key dimension are masked and normalized. Weighted values carry context into later layers. A final projection gives next-token logits.',
    code: `from math import exp, sqrt\nscores = [2/sqrt(4), 0/sqrt(4)]\nweights = [exp(x)/sum(map(exp, scores)) for x in scores]\nprint(weights)\nprint(sum(w*v for w,v in zip(weights,[10,2])))`,
    experiment:
      'Swap the scores while keeping values fixed. Notice how the result moves toward a different value. This toy head uses supplied scores; real projections are learned by backpropagating prediction loss.',
  },
  {
    title: 'Evaluate a question-answering system',
    walkthrough:
      'Keep a table of questions, relevant document IDs and expected facts. First measure whether retrieval finds the right evidence. Then check factual correctness, citations and whether the answer abstains when evidence is missing. Retrieval changes context at request time; fine-tuning changes weights and is often better suited to consistent behavior or format.',
    code: `gold = {"hours": {"D1"}, "returns": {"D2"}}\nfound = {"hours": ["D1"], "returns": ["D3"]}\nhits = [bool(gold[q] & set(found[q])) for q in gold]\nprint(sum(hits)/len(hits))  # hit rate: 0.5`,
    experiment:
      'Give one question two relevant IDs and retrieve only one. Compare hit rate with recall. Add a question that cannot be answered from the documents and define an abstention test.',
  },
]
