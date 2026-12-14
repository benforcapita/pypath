import { module, lesson } from './course.js'

module('Algorithms & Complexity', 'Analyze costs and recognize common interview patterns.')
lesson(
  'Big O & Linear Scans',
  'Big O describes growth as input size n increases. A single traversal costs O(n) time. Tracking one best value costs O(1) extra space, unlike sorting a copy at O(n log n) time. Start from real data so all-negative inputs work.',
  `best = -8\nfor x in [-9, -3]:\n    best = max(best, x)`,
  'Return the largest number without sorting or using max. Return None for an empty list.',
  'largest(xs)',
  `if not xs:\n    return None\nbest = xs[0]\nfor x in xs:\n    if x > best:\n        best = x\nreturn best`,
  '[-8,-2,-5]=>-2;[]=>None;[9,1,9]=>9',
  'Initialize from the first element after the empty check.',
)
lesson(
  'Frequency Maps',
  'A nested search for each item can take quadratic time. Counting in a dictionary trades O(k) space for expected linear time, where k is the number of distinct keys. Counter is the standard library version.',
  `counts = {}\nfor ch in "aba":\n    counts[ch] = counts.get(ch, 0) + 1`,
  'Count lowercase words split on whitespace. Keep punctuation.',
  'frequency(text)',
  `from collections import Counter\nreturn dict(Counter(text.lower().split()))`,
  `'Go go PY'=>{'go':2,'py':1};''=>{};'a! a'=>{'a!':1,'a':1}`,
  'Normalize before splitting, then count.',
)
lesson(
  'Two Pointers',
  'On sorted data, moving the left pointer right can only increase a pair sum. Moving the right pointer left can only decrease it. Each comparison eliminates at least one index, giving linear time and constant extra space.',
  `xs = [1, 4, 9]\nlo, hi = 0, len(xs)-1\nprint(xs[lo] + xs[hi])`,
  'Given sorted integers, return whether two different positions sum to target.',
  'has_pair(xs, target)',
  `i, j = 0, len(xs)-1\nwhile i < j:\n    s = xs[i] + xs[j]\n    if s == target:\n        return True\n    if s < target:\n        i += 1\n    else:\n        j -= 1\nreturn False`,
  '[1,2,5,7], 7=>True;[3], 6=>False;[-2,0,4], 1=>False;[2,2],4=>True',
  'Stop before the pointers meet.',
)
lesson(
  'Binary Search',
  'Maintain a half-open interval [lo, hi). If the middle value is too small, discard everything through mid. Otherwise keep mid as a possible answer by moving hi to mid. Halving the range gives logarithmic time.',
  `lo, hi = 0, 9\nmid = (lo + hi) // 2`,
  'Return the leftmost insertion index for target in a sorted list, including duplicates.',
  'lower_bound(xs, target)',
  `lo, hi = 0, len(xs)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if xs[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo`,
  '[1,2,2,4],2=>1;[],3=>0;[1,4],6=>2;[1,3],2=>1',
  'Use hi = len(xs) so insertion at the end is possible.',
)
lesson(
  'Stacks & Queues',
  'A stack removes the newest item first, useful for undo operations. A queue removes the oldest first, useful for scheduling. deque.popleft is constant time; list.pop(0) shifts the remaining elements.',
  `from collections import deque\nq = deque([1,2])\nq.append(3)\nprint(q.popleft())`,
  'Interpret a list of words. Each "undo" removes the most recent remaining word if any. Return remaining words.',
  'undo(words)',
  `stack = []\nfor word in words:\n    if word == "undo":\n        if stack:\n            stack.pop()\n    else:\n        stack.append(word)\nreturn stack`,
  `['a','b','undo']=>['a'];['undo']=>[];['a','undo','x']=>['x']`,
  'Only pop a nonempty stack.',
)
lesson(
  'Recursion & Memoization',
  'A recursive function solves smaller instances until a base case returns directly. Repeated calls can explode exponentially. Caching a result by input lets each distinct state be computed once. Recursive depth is still limited.',
  `from functools import cache\n@cache\ndef fact(n):\n    return 1 if n < 2 else n * fact(n-1)`,
  'Return Fibonacci number n for 0 <= n <= 100. Start with 0, 1. Each later number adds the two preceding values.',
  'fib(n)',
  `a, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nreturn a`,
  '0=>0;1=>1;10=>55;40=>102334155',
  'Try @cache on a helper, or iterate with just the last two states for O(1) stored numbers.',
)

module('Data Analysis with Python', 'Clean, summarize and prepare datasets for modeling.')
lesson(
  'Missing Values',
  'A missing measurement is different from zero. Filtering by truthiness drops both. Check identity with None instead. If missingness correlates with the outcome, dropping rows can bias the analysis.',
  `print([v for v in [0,None,2] if v is not None])`,
  'Return the arithmetic mean of nonmissing numbers as a float, or None if none remain.',
  'mean(xs)',
  `valid = [x for x in xs if x is not None]\nreturn sum(valid) / len(valid) if valid else None`,
  '[0,None,4]=>2.0;[None]=>None;[1,2]=>1.5',
  'Divide by the number of valid entries only.',
)
lesson(
  'Median & Outliers',
  'A single large value can dominate the mean. Sorting and taking the middle value gives a median resistant to extremes. For an even count, average the middle pair. statistics.median implements both cases.',
  `from statistics import median\nprint(median([1,2,99]))`,
  'Return the median latency as a float, or None for no observations.',
  'latency(xs)',
  `from statistics import median\nreturn float(median(xs)) if xs else None`,
  '[1,2,99]=>2.0;[3,1,5,9]=>4.0;[]=>None',
  'Convert the odd-length result to float as well.',
)
lesson(
  'Group By & Aggregate',
  'Group rows with a dictionary keyed by category. Accumulating totals avoids copying every row into a separate list. This is the same split and combine pattern behind SQL GROUP BY and pandas groupby.',
  `from collections import defaultdict\nd = defaultdict(int)\nd["books"] += 3`,
  'Given (department, amount) pairs, return total amount per department. Include refunds as negatives.',
  'totals(rows)',
  `result = {}\nfor key, amount in rows:\n    result[key] = result.get(key, 0) + amount\nreturn result`,
  `[('a',3),('b',2),('a',-1)]=>{'a':2,'b':2};[]=>{};[('a',0)]=>{'a':0}`,
  'Initialize an unseen category to zero.',
)
lesson(
  'Vectors & Dot Products',
  'A feature vector is an ordered list of measurements. A dot product multiplies corresponding coordinates and sums them. With one weight per feature it computes a linear score. NumPy expresses this as a @ b for one-dimensional arrays.',
  `print(sum(x*y for x,y in zip([2,3],[4,5])))`,
  'Return the dot product of two integer lists, or None if dimensions differ.',
  'dot(a, b)',
  `if len(a) != len(b):\n    return None\nreturn sum(x*y for x,y in zip(a,b))`,
  '[1,2],[3,4]=>11;[],[]=>0;[1],[2,3]=>None',
  'Check lengths before zip silently truncates.',
)
lesson(
  'Feature Scaling',
  'Min-max scaling subtracts the minimum and divides by the range. A large measurement scale can otherwise dominate distances. Learn bounds from training data only, then reuse them on new records, even if a result falls outside [0,1].',
  `print((15 - 10) / (30 - 10))`,
  'Transform each value using supplied training bounds lo and hi. Round to four decimals. For equal bounds return zeros.',
  'scale(xs, lo, hi)',
  `if hi == lo:\n    return [0.0] * len(xs)\nreturn [round((x-lo)/(hi-lo),4) for x in xs]`,
  '[10,15,35],10,30=>[0,0.25,1.25];[3],3,3=>[0];[1],0,3=>[0.3333]',
  'Do not clip values above 1.',
)
lesson(
  'Train & Test Splits',
  'Evaluate on records the model has not seen. For time series, train on earlier records and test on later ones so future information cannot leak backward. Use validation data for tuning and reserve a final test for reporting.',
  `series = [1,2,3,4,5]\nprint(series[:3], series[3:])`,
  'Return (train, test) lists with the earliest floor(80%) of ordered rows in train.',
  'split(rows)',
  `cut = len(rows) * 4 // 5\nreturn rows[:cut], rows[cut:]`,
  '[1,2,3,4,5]=>([1,2,3,4],[5]);[]=>([],[]);[1,2,3]=>([1,2],[3])',
  'Use the same index as the exclusive stop and inclusive start.',
)

module('Machine Learning', 'Fit models, measure errors and evaluate classifications.')
lesson(
  'Linear Prediction',
  'Supervised learning pairs features with known targets. In y = wx + b, the slope w changes the prediction per unit of x, and the intercept b is the prediction at zero. Fitting chooses these parameters from data.',
  `w, b = 2, 3\nprint(w * 4 + b)`,
  'Return predictions for every input in xs using weight w and bias b.',
  'predict(xs, w, b)',
  'return [w*x+b for x in xs]',
  '[0,1,2],3,1=>[1,4,7];[],1,0=>[];[-1],-2,1=>[3]',
  'Apply the same line to every input.',
)
lesson(
  'Loss Functions',
  'A residual is a prediction minus its target. Squaring prevents positive and negative errors from cancelling and gives large mistakes more influence. Mean squared error has squared units, unlike mean absolute error.',
  `print((2 - 5)**2)  # 9`,
  'Return mean squared error as a float for equal-length lists. Return None for empty inputs.',
  'mse(actual, predicted)',
  `if not actual:\n    return None\nreturn sum((a-p)**2 for a,p in zip(actual,predicted))/len(actual)`,
  '[1,3],[2,2]=>1.0;[],[]=>None;[2,4],[2,7]=>4.5',
  'Square each difference before summing.',
)
lesson(
  'Gradient Descent',
  'The derivative tells you which direction increases loss. Subtract a small multiple of it to descend. For one example and loss (wx-y)^2, the chain rule gives 2(wx-y)x. A very large learning rate can overshoot the minimum.',
  `w, gradient, rate = 2, 4, 0.1\nw -= rate * gradient`,
  'Update one weight once using the squared loss gradient for (x,y), no bias. Return a float rounded to six decimals.',
  'step(w, x, y, rate)',
  `gradient = 2*(w*x-y)*x\nreturn round(float(w-rate*gradient),6)`,
  '0,2,4,0.1=>1.6;2,2,4,0.1=>2.0;3,1,0,0.5=>0.0',
  'Compute the residual first. A negative gradient should increase the weight.',
)
lesson(
  'Nearest Neighbors',
  'Instance-based models keep labeled examples. For one-dimensional data, absolute difference measures distance. The nearest example supplies a label. This requires little training but each naive prediction scans every row.',
  `print(min([1,6,8], key=lambda n: abs(n-5)))`,
  'Given nonempty (number, label) pairs, return the label closest to query. Ties favor the earlier row.',
  'nearest(rows, query)',
  `return min(rows, key=lambda row: abs(row[0]-query))[1]`,
  `[(1,'a'),(4,'b')],3=>'b';[(0,'x'),(2,'y')],1=>'x';[(-1,'z')],9=>'z'`,
  'min keeps the first tie, then index the label.',
)
lesson(
  'Logistic Classification',
  'A sigmoid maps a real score to (0,1). Logistic regression uses it to estimate positive class probability. A threshold converts probability to a decision. Raising that threshold generally reduces positive predictions, including some correct ones.',
  `import math\nprint(1/(1+math.exp(0)))`,
  'For a score between -100 and 100, return whether sigmoid(score) is at least threshold.',
  'classify(score, threshold)',
  `import math\nreturn 1/(1+math.exp(-score)) >= threshold`,
  '0,0.5=>True;2,0.9=>False;-2,0.1=>True',
  'Remember the negative sign inside exp.',
)
lesson(
  'Precision & Recall',
  'True positives are correct alerts. Precision asks how many alerts were correct; recall asks how many real positives were found. Accuracy alone can mislead: always predicting negative gets 99% accuracy when only 1% are positive.',
  `tp, fp, fn = 6, 2, 4\nprint(tp/(tp+fp), tp/(tp+fn))`,
  'Return (precision, recall) rounded to three decimals from counts tp, fp and fn. Use 0 for undefined ratios.',
  'metrics(tp, fp, fn)',
  `p = tp/(tp+fp) if tp+fp else 0\nr = tp/(tp+fn) if tp+fn else 0\nreturn round(p,3), round(r,3)`,
  '2,1,2=>(0.667,0.5);0,0,0=>(0,0);4,0,1=>(1,0.8)',
  'Guard each denominator independently.',
)

module('Neural Networks & LLMs', 'Explore activations, tokenization, attention and generation.')
lesson(
  'Neurons & ReLU',
  'A dense neuron computes a weighted sum plus bias. ReLU replaces negative results with zero. Without nonlinear activations, stacking affine layers still produces a single affine mapping, limiting what a network can represent.',
  `print([max(0,z) for z in [-1,0,3]])`,
  'Return ReLU of the dot product of equal-length inputs and weights plus bias.',
  'neuron(xs, weights, bias)',
  `return max(0, sum(x*w for x,w in zip(xs,weights))+bias)`,
  '[2,3],[1,-1],0=>0;[2,3],[1,1],-2=>3;[],[],4=>4',
  'Add bias once before applying max.',
)
lesson(
  'Softmax Probabilities',
  'A language model emits raw scores called logits. Softmax exponentiates and normalizes them into probabilities. Subtracting the maximum from every score preserves ratios while avoiding overflow.',
  `import math\nprint(math.exp(0), math.exp(-1))`,
  'Return stable softmax probabilities rounded to four decimals for a nonempty list.',
  'softmax(scores)',
  `import math\npeak = max(scores)\ne = [math.exp(x-peak) for x in scores]\ntotal = sum(e)\nreturn [round(x/total,4) for x in e]`,
  '[1,1]=>[0.5,0.5];[1000,1001]=>[0.2689,0.7311];[5]=>[1.0]',
  'Normalize using the unrounded exponentials.',
)
lesson(
  'Tokens & Vocabulary',
  'Models work on integer token IDs. Real tokenizers often split words into subwords and encode punctuation. A simple whitespace tokenizer illustrates vocabulary lookup but cannot estimate a specific provider’s token bill reliably.',
  `vocab = {"hello": 1}\nprint(vocab.get("world", 0))`,
  'Lowercase text, split on whitespace and map each word to its vocabulary ID. Use 0 for unknowns.',
  'encode(text, vocab)',
  `return [vocab.get(w,0) for w in text.lower().split()]`,
  `'AI is AI',{'ai':2}=>[2,0,2];'',{}=>[];'New!',{'new':1}=>[0]`,
  'Preserve repeated tokens and punctuation.',
)
lesson(
  'Embeddings & Pooling',
  'An embedding maps a token to a learned vector. Mean pooling averages each dimension across tokens to make a fixed-size vector. It loses word order: reversing all tokens yields the same mean.',
  `rows = [[1,2],[3,4]]\nprint(list(zip(*rows)))`,
  'Average the columns of equally sized vectors. Return [] for no vectors.',
  'pool(rows)',
  `return [sum(col)/len(col) for col in zip(*rows)]`,
  '[[1,2],[3,4]]=>[2,3];[]=>[];[[0],[3]]=>[1.5]',
  'Unpack rows into zip to transpose them.',
)
lesson(
  'Attention Weights',
  'Attention compares a query against keys, scales scores and applies softmax. The resulting weights blend value vectors. In causal generation, later positions are masked before normalization so a token cannot read the future.',
  `weights = [0.25,0.75]\nprint(0.25*2 + 0.75*6)`,
  'Given normalized attention weights and matching value vectors, return the weighted sum per dimension rounded to four decimals.',
  'attend(weights, values)',
  `return [round(sum(w*x for w,x in zip(weights,col)),4) for col in zip(*values)]`,
  '[0.25,0.75],[[2,0],[6,4]]=>[5,3];[1],[[3]]=>[3];[0,1],[[9],[2]]=>[2]',
  'Transpose the values. Take a dot product per column.',
)
lesson(
  'Next-Token Decoding',
  'Generation repeatedly predicts a distribution and chooses a token. Greedy decoding picks the highest score. Sampling adds variety; dividing logits by a small positive temperature sharpens the distribution. An end token or length cap stops the loop.',
  `scores = {"cat":0.7,"dog":0.3}\nprint(max(scores, key=scores.get))`,
  'Given a list of nonempty token-to-score dictionaries, greedily pick each winner until <end>. Return words joined with spaces, excluding <end>. Ties favor insertion order.',
  'decode(steps)',
  `out = []\nfor scores in steps:\n    token = max(scores, key=scores.get)\n    if token == "<end>":\n        break\n    out.append(token)\nreturn " ".join(out)`,
  `[{'hi':2,'bye':1},{'<end>':3},{'x':1}]=>'hi';[]=>'';[{'a':1,'b':1},{'c':2}]=>'a c'`,
  'Use break before adding the end token.',
)

module('Applied AI & Retrieval', 'Build search, context assembly and evaluation pipelines.')
lesson(
  'Document Chunking',
  'Long documents can exceed a context window. Split them into chunks before indexing. Overlap preserves context at boundaries but increases storage and may retrieve repeated text. In production, keep source IDs and offsets.',
  `print("one two three".split()[:2])`,
  'Return word chunks of size n with one word of overlap, n >= 2. Stop after covering the last word. Normalize spaces.',
  'chunks(text, n)',
  `words = text.split()\nout = []\nfor i in range(0,len(words),n-1):\n    out.append(" ".join(words[i:i+n]))\n    if i+n >= len(words):\n        break\nreturn out`,
  `'a b c d e',3=>['a b c','c d e'];'a b c d',3=>['a b c','c d'];'',2=>[];'x',3=>['x']`,
  'Advance by n-1 and break if the current window reaches the end.',
)
lesson(
  'Cosine Similarity',
  'Cosine divides a dot product by both vector lengths. It measures direction rather than scale, ranging from -1 to 1 for nonzero real vectors. A zero vector has no direction; choose a documented fallback.',
  `import math\nprint(math.sqrt(3**2 + 4**2))`,
  'Return cosine similarity of equal-length vectors as a float rounded to four decimals, or 0.0 for zero length.',
  'cosine(a, b)',
  `from math import hypot\nnorm = hypot(*a)*hypot(*b)\nreturn round(sum(x*y for x,y in zip(a,b))/norm,4) if norm else 0.0`,
  '[1,0],[1,1]=>0.7071;[0],[1]=>0.0;[2],[-1]=>-1.0',
  'math.hypot(*v) computes the Euclidean norm.',
)
lesson(
  'Vector Search',
  'Exact search compares a query with every stored vector. With unit vectors the dot product equals cosine. Large vector databases may use approximate indexes to reduce latency at the cost of sometimes missing neighbors.',
  `print(sorted({"a":1,"b":4}.items(),key=lambda p:-p[1]))`,
  'Given a dictionary of ID to unit vector and a unit query, return the k highest-scoring IDs, ties in insertion order. k is nonnegative.',
  'search(index, query, k)',
  `def score(key):\n    return sum(a*b for a,b in zip(index[key],query))\nreturn sorted(index,key=score,reverse=True)[:k]`,
  `{'a':[0,1],'b':[1,0]},[1,0],1=>['b'];{},[1],3=>[];{'x':[1],'y':[1]},[1],2=>['x','y']`,
  'Sort keys using a nested score function.',
)
lesson(
  'Graph Retrieval',
  'Graph databases represent entities as nodes and relationships as edges. A two-hop traversal can find related concepts without a vector model. A set prevents repeated paths from duplicating results. Direction matters.',
  `graph = {"A":["B"],"B":["C"]}\nprint(graph["A"])`,
  'Return sorted unique nodes reachable by exactly two directed edges, excluding the starting node. Missing keys are leaves.',
  'two_hops(graph, start)',
  `return sorted({v for u in graph.get(start,[]) for v in graph.get(u,[]) if v != start})`,
  `{'a':['b'],'b':['a','c']},'a'=>['c'];{},'a'=>[];{'a':['b','c'],'b':['z'],'c':['z']},'a'=>['z']`,
  'Use two nested loops and a set.',
)
lesson(
  'Grounded Prompts',
  'Retrieval-augmented generation supplies relevant passages at inference time rather than changing model weights. Label evidence with source IDs so claims can be checked. A prompt alone cannot guarantee accuracy; verify generated citations against the passages.',
  `print("\\n".join(["[1] Paris", "[2] Rome"]))`,
  'Format passages one per line as [1] text, [2] text, etc., then append Q: followed by a space and the question on its own line. No leading or trailing newline.',
  'prompt(passages, question)',
  `lines = [f"[{i}] {p}" for i,p in enumerate(passages,1)]\nreturn "\\n".join(lines + ["Q: " + question])`,
  `['Paris','Rome'],'Where?'=>'[1] Paris\\n[2] Rome\\nQ: Where?';[],'Why?'=>'Q: Why?'`,
  'enumerate(passages, 1) gives one-based labels.',
)
lesson(
  'Evaluating Retrieval',
  'Recall at k measures the fraction of relevant documents present among the first k results. Evaluate retrieval separately from answer quality. Track latency, unsupported claims and cost alongside quality on representative held-out queries.',
  `print(len({"a","b"} & {"b","c"}))`,
  'Return recall at k as a float rounded to three decimals. Ignore duplicate IDs. Return 0.0 for no relevant IDs.',
  'recall(ranked, relevant, k)',
  `truth = set(relevant)\nreturn round(len(set(ranked[:k]) & truth)/len(truth),3) if truth else 0.0`,
  `['x','a','b'],['a','b'],2=>0.5;[],[],2=>0.0;['x','x'],['x','y','z'],2=>0.333`,
  'Slice before deduplicating the retrieved results.',
)
