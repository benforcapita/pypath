import './advanced.js'
import { lesson } from './course.js'

function problem(title, level, task, signature, cases, hint, solution, approach) {
  lesson(title, approach, '', task, signature, solution, cases, hint, 'Challenge', level)
}
problem(
  'Two Sum',
  'Easy',
  'Return indices of two distinct integers adding to target, or []. Scan left to right and return the first pair completed, keeping the earliest index for each value.',
  'two_sum(nums, target)',
  '[2,7,11,15],9=>[0,1];[3,3],6=>[0,1];[2],4=>[];[-1,-1,4],3=>[0,2]',
  'What value would complete the pair at this position?',
  `seen = {}\nfor i,x in enumerate(nums):\n    if target-x in seen:\n        return [seen[target-x],i]\n    seen.setdefault(x,i)\nreturn []`,
  'Store prior indices by value. Lookup before insertion prevents reusing a position. Expected O(n) time and O(n) space.',
)
problem(
  'Valid Palindrome',
  'Easy',
  'Ignore case and non-alphanumeric characters. Return whether the remaining string reads the same backwards.',
  'palindrome(s)',
  `'A man, a plan, a canal: Panama!'=>True;'race a car'=>False;''=>True;'0P'=>False`,
  'Use isalnum and reverse a slice.',
  `text = "".join(c.lower() for c in s if c.isalnum())\nreturn text == text[::-1]`,
  'Normalize once and compare with a reversed copy. Both time and space are O(n). Two indices can avoid allocating the copy.',
)
problem(
  'Missing Number',
  'Easy',
  'A list contains distinct integers from 0 through n with one missing, where n is its length. Find the missing value.',
  'missing(xs)',
  '[3,0,1]=>2;[]=>0;[0,1]=>2;[1]=>0',
  'Compare the observed sum against the triangular number.',
  `n = len(xs)\nreturn n*(n+1)//2 - sum(xs)`,
  'The full sum is n(n+1)/2. Subtraction cancels every present number in O(n) time and O(1) additional numbers.',
)
problem(
  'Best Time to Sell',
  'Easy',
  'Return the highest profit from buying once then selling on a later day. Return 0 if no trade helps.',
  'profit(prices)',
  '[7,1,5,3,6,4]=>5;[5,3,2]=>0;[]=>0;[2,8,1]=>6',
  'Track the cheapest day seen so far.',
  `best, low = 0, float("inf")\nfor price in prices:\n    low = min(low,price)\n    best = max(best,price-low)\nreturn best`,
  'Each day only needs the prior minimum. O(n) time, O(1) space.',
)
problem(
  'First Unique Character',
  'Easy',
  'Return the index of the first character that occurs once, or -1.',
  'unique(s)',
  `'level'=>2;'aabb'=>-1;''=>-1;'xxyzz'=>2`,
  'Use a counting pass and an ordered pass.',
  `from collections import Counter\ncounts = Counter(s)\nreturn next((i for i,c in enumerate(s) if counts[c]==1),-1)`,
  'Counting avoids rescanning the string for every candidate. O(n) time and O(k) space for k characters.',
)
problem(
  'Balanced Brackets',
  'Easy',
  'Given only (), [] and {}, decide whether every bracket is matched in the correct nesting order.',
  'balanced(s)',
  `'([])'=>True;'([)]'=>False;']'=>False;'('=>False;''=>True`,
  'The last open bracket must close first.',
  `stack = []\npairs = {")":"(","]":"[","}":"{"}\nfor ch in s:\n    if ch in pairs:\n        if not stack or stack.pop()!=pairs[ch]:\n            return False\n    else:\n        stack.append(ch)\nreturn not stack`,
  'Push openers onto a stack. Any mismatched closer fails immediately. O(n) time and space.',
)
problem(
  'Merge Sorted Lists',
  'Easy',
  'Merge two nondecreasing integer lists into a sorted list. Preserve duplicates and use linear time.',
  'merge(a, b)',
  '[1,3],[2,3]=>[1,2,3,3];[],[2]=>[2];[],[]=>[];[0,1],[-1]=>[-1,0,1]',
  'Advance only the pointer supplying the next output.',
  `i = j = 0\nout = []\nwhile i<len(a) and j<len(b):\n    if a[i]<=b[j]:\n        out.append(a[i])\n        i += 1\n    else:\n        out.append(b[j])\n        j += 1\nreturn out+a[i:]+b[j:]`,
  'Consume the smaller head, then append the remaining suffix. O(n+m) time and output space.',
)
problem(
  'Climbing Stairs',
  'Easy',
  'Count ordered ways to climb n stairs using steps of 1 or 2. There is one way to stay at step zero.',
  'stairs(n)',
  '0=>1;2=>2;5=>8;35=>14930352',
  'Group paths by their final step.',
  `a,b = 1,1\nfor _ in range(n):\n    a,b = b,a+b\nreturn a`,
  'A path ends with one or two steps, so ways(n) = ways(n-1) + ways(n-2). O(n) iterations and two state values.',
)
problem(
  'Longest Unique Substring',
  'Medium',
  'Return the length of the longest contiguous substring with no repeated characters.',
  'longest(s)',
  `'abcabcbb'=>3;'abba'=>2;''=>0;'pwwkew'=>3`,
  'Remember the last index of each character. Never move the left boundary backwards.',
  `last = {}\nleft = best = 0\nfor i,c in enumerate(s):\n    left = max(left,last.get(c,-1)+1)\n    last[c] = i\n    best = max(best,i-left+1)\nreturn best`,
  'Maintain a sliding window containing only unique characters. O(n) time, O(k) space.',
)
problem(
  'Group Anagrams',
  'Medium',
  'Group lowercase anagrams, preserving first group appearance and word order within groups.',
  'anagrams(words)',
  `['eat','tea','tan','ate','nat','bat']=>[['eat','tea','ate'],['tan','nat'],['bat']];[]=>[];['','']=>[['','']]`,
  'Anagrams share a sorted spelling.',
  `groups = {}\nfor w in words:\n    groups.setdefault(tuple(sorted(w)),[]).append(w)\nreturn list(groups.values())`,
  'An immutable tuple makes the sorted spelling hashable. O(n k log k) time for n words of max length k; O(nk) storage.',
)
problem(
  'Product Except Self',
  'Medium',
  'Return the product of all other elements for each position. Do not divide. The empty product is 1.',
  'products(xs)',
  '[1,2,3,4]=>[24,12,8,6];[0,2,0]=>[0,0,0];[5]=>[1];[0,-2,3]=>[-6,0,0]',
  'Write prefix products first, then multiply by suffix products.',
  `out = []\np = 1\nfor x in xs:\n    out.append(p)\n    p *= x\np = 1\nfor i in range(len(xs)-1,-1,-1):\n    out[i] *= p\n    p *= xs[i]\nreturn out`,
  'Two directional passes handle zeros naturally in O(n) time and constant auxiliary space excluding output.',
)
problem(
  'Merge Intervals',
  'Medium',
  'Merge overlapping or touching closed intervals and return them in increasing order.',
  'intervals(rows)',
  '[[1,3],[8,9],[2,6]]=>[[1,6],[8,9]];[]=>[];[[2,4],[1,2]]=>[[1,4]];[[1,9],[3,4]]=>[[1,9]]',
  'Sort by start. Only the last output can still overlap.',
  `out = []\nfor a,b in sorted(rows):\n    if out and a <= out[-1][1]:\n        out[-1][1] = max(out[-1][1], b)\n    else:\n        out.append([a,b])\nreturn out`,
  'Keep the furthest end of each merged segment. Sorting dominates O(n log n) time, with O(n) space.',
)
problem(
  'Top K Frequent',
  'Medium',
  'Return up to k most frequent integers, most frequent first. Break ties by first appearance.',
  'popular(nums, k)',
  '[3,1,1,3,2],2=>[3,1];[],1=>[];[4,4,1],0=>[];[1,2,2],1=>[2]',
  'Counter has a method that returns ranked pairs.',
  `from collections import Counter\nreturn [v for v,n in Counter(nums).most_common(k)]`,
  'Count in one pass, then select with a heap for small k. Expected O(n + u log(k+1)) time and O(u) space for u distinct values.',
)
problem(
  'Shortest Graph Path',
  'Medium',
  'Return the fewest directed edges from start to goal in an adjacency dictionary. Return -1 if unreachable. Missing keys have no outgoing edges.',
  'distance(graph, start, goal)',
  `{1:[2,3],2:[4],3:[5],5:[4]},1,4=>2;{1:[2],2:[1]},1,3=>-1;{},1,1=>0`,
  'A FIFO queue explores all neighbors before their children.',
  `from collections import deque\nq = deque([(start,0)])\nseen = {start}\nwhile q:\n    node,d = q.popleft()\n    if node == goal:\n        return d\n    for v in graph.get(node,[]):\n        if v not in seen:\n            seen.add(v)\n            q.append((v,d+1))\nreturn -1`,
  'Breadth-first search visits nodes in distance order. Mark on enqueue to avoid cycles. O(V+E) time and O(V) space.',
)
problem(
  'Coin Change',
  'Medium',
  'Return the minimum number of positive coins needed to make amount, reusing coins freely. Return -1 if impossible.',
  'coins(values, amount)',
  '[1,2,5],11=>3;[2],3=>-1;[],0=>0;[1,3,4],6=>2',
  'A greedy largest coin can fail. Solve smaller amounts in order.',
  `dp = [0]+[float("inf")]*amount\nfor n in range(1,amount+1):\n    for c in values:\n        if c <= n:\n            dp[n] = min(dp[n],dp[n-c]+1)\nreturn -1 if dp[-1]==float("inf") else dp[-1]`,
  'For each possible last coin, extend an optimal smaller solution. O(amount × number of denominations) time, O(amount) space.',
)
problem(
  'Minimum Covering Window',
  'Hard',
  'Return the shortest substring of s containing all characters of t with multiplicity. Prefer the earliest tie. Return empty text if impossible or t is empty.',
  'window(s, t)',
  `'ADOBECODEBANC','ABC'=>'BANC';'a','aa'=>'';'aaab','aab'=>'aab';'abc',''=>''`,
  'Track missing occurrences, not just distinct characters.',
  `from collections import Counter\nif not t:\n    return ""\nneed = Counter(t)\nmissing = len(t)\nleft = 0\nbest = (0,len(s)+1)\nfor right,c in enumerate(s,1):\n    if need[c]>0:\n        missing -= 1\n    need[c] -= 1\n    while not missing:\n        if right-left < best[1]-best[0]:\n            best = left,right\n        need[s[left]] += 1\n        if need[s[left]] > 0:\n            missing += 1\n        left += 1\nreturn s[best[0]:best[1]] if best[1]<=len(s) else ""`,
  'Expand until valid, shrink until invalid. Each pointer advances at most n times. O(n+m) time and O(distinct characters) space.',
)
problem(
  'Trapping Rain Water',
  'Hard',
  'For nonnegative unit-width heights, calculate total water held between bars after rainfall.',
  'water(h)',
  '[0,1,0,2,1,0,1,3,2,1,2,1]=>6;[]=>0;[4,2,0,3,2,5]=>9;[1,2,3]=>0',
  'The smaller bounding maximum determines how much water can sit above the next bar.',
  `l,r = 0,len(h)-1\nleft = right = total = 0\nwhile l <= r:\n    if left <= right:\n        left = max(left,h[l])\n        total += left-h[l]\n        l += 1\n    else:\n        right = max(right,h[r])\n        total += right-h[r]\n        r -= 1\nreturn total`,
  'Process from the side with the lower known wall, updating the wall before adding depth. O(n) time and O(1) space.',
)
problem(
  'Edit Distance',
  'Hard',
  'Return the fewest insertions, deletions or single-character replacements that transform a into b.',
  'edits(a, b)',
  `'horse','ros'=>3;'','abc'=>3;'kitten','sitting'=>3;'same','same'=>0`,
  'For each pair of prefixes, consider the last operation.',
  `row = list(range(len(b)+1))\nfor i,x in enumerate(a,1):\n    prev,row = row,[i]\n    for j,y in enumerate(b,1):\n        row.append(min(prev[j]+1,row[j-1]+1,prev[j-1]+(x!=y)))\nreturn row[-1]`,
  'The prior row represents deletion, the current left cell insertion and the diagonal replacement or match. O(mn) time and O(len(b)) space.',
)

function project(title, level, brief, steps, task, signature, cases, hint, solution) {
  lesson(title, brief, steps, task, signature, solution, cases, hint, 'Project', level)
}
project(
  'Expense Report',
  'Easy',
  'Turn a CSV export into a monthly budget report. Store money as integer cents to avoid floating-point rounding.',
  '1. Parse the header with csv.DictReader.\n2. Skip invalid amounts and blank categories.\n3. Normalize category names and aggregate refunds.\n4. Check that totals reconcile with the valid rows.',
  'Given CSV text with category,cents headers, return totals by trimmed lowercase category. Ignore noninteger amounts and empty categories.',
  'expenses(text)',
  `'category,cents\\nFood,500\\nfood,-50\\n,1'=>{'food':450};'category,cents\\nx,bad'=>{};'category,cents\\n Travel ,0'=>{'travel':0}`,
  'Catch ValueError around int only. Use io.StringIO to read the export.',
  `import csv, io\nout = {}\nfor row in csv.DictReader(io.StringIO(text)):\n    name = row["category"].strip().lower()\n    try:\n        value = int(row["cents"])\n    except (ValueError,TypeError):\n        continue\n    if name:\n        out[name] = out.get(name,0)+value\nreturn out`,
)
project(
  'API Log Monitor',
  'Easy',
  'Summarize newline-delimited JSON from an application. Track latency separately from errors so a fast failure is still counted.',
  '1. Parse each line as a JSON object.\n2. Select records with numeric status and ms.\n3. Count server errors and average all valid timings.\n4. Test an empty export.',
  'Return (valid count, count with status >= 500, mean ms rounded to 2 places). Ignore malformed lines, nonobjects and missing or nonnumeric fields. Use zero for empty mean.',
  'monitor(text)',
  `'{"status":200,"ms":20}\\nbad\\n{"status":503,"ms":5}'=>(2,1,12.5);''=>(0,0,0);'{}\\nnull\\n{"ms":"2","status":200}'=>(0,0,0)`,
  'Use type(value) in (int, float) to exclude booleans.',
  `import json\nerrors = 0\ntimes = []\nfor line in text.splitlines():\n    try:\n        row = json.loads(line)\n    except ValueError:\n        continue\n    if not isinstance(row,dict) or not all(type(row.get(k)) in (int,float) for k in ("ms","status")):\n        continue\n    errors += row["status"] >= 500\n    times.append(row["ms"])\nreturn len(times),errors,round(sum(times)/len(times),2) if times else 0`,
)
project(
  'Rent Price Predictor',
  'Medium',
  'Train a one-feature linear regression model from labeled examples. Learn both slope and intercept rather than hard-coding a price per square foot.',
  '1. Compute training means mx and my.\n2. Sum (x-mx)(y-my) and divide by sum (x-mx)^2.\n3. Compute intercept my - slope * mx.\n4. Predict unseen values. Inspect errors on a new example.',
  'Given nonempty (area, rent) training pairs, return predicted rents for areas rounded to two decimals. If all training areas match, always predict mean rent.',
  'rent(train, areas)',
  '[(1,5),(2,7),(3,9)],[4,0]=>[11,3];[(2,4),(2,8)],[3]=>[6];[(0,1),(1,3),(2,4)],[3]=>[5.67]',
  'Centering x and y makes the best-fit line pass through the training means.',
  `from statistics import mean\nmx,my = map(mean,zip(*train))\nvariance = sum((x-mx)**2 for x,y in train)\nslope = sum((x-mx)*(y-my) for x,y in train)/variance if variance else 0\nreturn [round(my+slope*(x-mx),2) for x in areas]`,
)
project(
  'Support Ticket Classifier',
  'Medium',
  'Train a multinomial naive Bayes classifier to route incoming tickets. This model treats tokens as conditionally independent given the class. Logarithms turn a product of small probabilities into a stable sum.',
  '1. Count tickets and token occurrences by label.\n2. Build a shared vocabulary V from training text.\n3. Start with log(class count / total tickets).\n4. Add log((word count + 1) / (class tokens + |V|)) per known query token.\n5. Choose the highest score.',
  'Given nonempty (text, label) training rows and a query, return the winning label. Lowercase, split on whitespace, ignore unknown words and prefer the first observed label on ties.',
  'route(train, query)',
  `[('pay bill','billing'),('reset login','account')],'LOGIN help'=>'account';[('pay','b'),('card','b'),('login','a')],'unknown'=>'b';[('a','x'),('b','y')],''=>'x';[('a','x'),('b','y')],'b b a'=>'y'`,
  'Use Counter for ticket priors and one Counter per class. Include repeated query words.',
  `from collections import Counter, defaultdict\nfrom math import log\ncounts = Counter()\nwords = defaultdict(Counter)\nvocab = set()\nfor text,label in train:\n    tokens = text.lower().split()\n    counts[label] += 1\n    words[label].update(tokens)\n    vocab.update(tokens)\ndef score(label):\n    c = words[label]\n    denom = sum(c.values()) + len(vocab)\n    return log(counts[label]/len(train)) + sum(log((c[w]+1)/denom) for w in query.lower().split() if w in vocab)\nreturn max(counts,key=score)`,
)
project(
  'Movie Recommender',
  'Medium',
  'Build content-based recommendations from genre tags. Jaccard similarity compares overlap to the size of the union, avoiding a bias toward movies with many tags.',
  '1. Convert user interests and movie tags into sets.\n2. Compute intersection size divided by union size.\n3. Exclude watched titles and zero matches.\n4. Rank by score, then alphabetically.',
  'Return up to k unseen titles for a dictionary of movie to tags, interests list and watched list. Ignore duplicates. k is nonnegative.',
  'recommend(movies, interests, watched, k)',
  `{'B':['sf','fun'],'A':['sf'],'C':['art']},['sf'],[],2=>['A','B'];{'A':['x']},['x'],['A'],1=>[];{'Z':['a'],'B':['a']},['a'],[],1=>['B'];{'x':[]},[],[],1=>[]`,
  'Sort tuples of (-score, title) so ties need no special processing.',
  `likes = set(interests)\nseen = set(watched)\nranked = []\nfor name,tags in movies.items():\n    tags = set(tags)\n    if name not in seen and likes & tags:\n        ranked.append((-len(likes & tags)/len(likes | tags),name))\nreturn [name for _,name in sorted(ranked)[:k]]`,
)
project(
  'RAG Context Builder',
  'Hard',
  'Build the retrieval stage of a question-answering assistant. Use transparent bag-of-words vectors instead of an external embedding service. Return cited context for a generator, not a fabricated answer.',
  '1. Lowercase and split on whitespace. Count terms.\n2. Score documents by cosine similarity to the query.\n3. Drop zero matches and sort descending, stable on ties.\n4. Fit whole documents into a word budget, skipping oversized ones.\n5. Emit source IDs and original text in ranked order.',
  'Given an ID-to-text dictionary, query and word budget, return lines in the form [id] original text joined by newline. Count only document words toward budget. Return empty text if nothing fits.',
  'context(docs, query, budget)',
  `{'a':'red red','b':'red sky','c':'sea'},'red',4=>'[a] red red\\n[b] red sky';{'a':'x x x','b':'x y'},'x',2=>'[b] x y';{'a':''},'x',3=>'';{'a':'Red','b':'red'},'red',1=>'[a] Red';{'x':'blue'},'',2=>''`,
  'Use Counter for sparse vectors. Compute each norm from all its counts, not just shared terms.',
  `from collections import Counter\nfrom math import hypot\nq = Counter(query.lower().split())\ndef score(key):\n    d = Counter(docs[key].lower().split())\n    norm = hypot(*q.values()) * hypot(*d.values())\n    return sum(q[w]*d[w] for w in q)/norm if norm else 0\nout = []\nfor key in sorted(docs,key=score,reverse=True):\n    n = len(docs[key].split())\n    if score(key)>0 and n <= budget:\n        out.append(f"[{key}] {docs[key]}")\n        budget -= n\nreturn "\\n".join(out)`,
)
