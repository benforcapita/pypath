import { lessonStarter } from './starters.js'

export const modules = []
export const items = []
export function module(title, description) {
  modules.push({ title, description, lessons: [] })
}
export function lesson(
  title,
  theory,
  example,
  task,
  signature,
  body,
  cases,
  hint,
  kind = 'Lesson',
  difficulty = 'Easy',
) {
  const id = signature.split('(')[0]
  const prefix = signature.includes('(') ? `def ${signature}:\n` : ''
  const indent = prefix ? '    ' : ''
  const solution =
    prefix +
    body
      .split('\n')
      .map((line) => indent + line)
      .join('\n')
  const starter =
    kind === 'Lesson'
      ? lessonStarter(id, prefix)
      : prefix + indent + '# Write your code here\n' + indent + (prefix ? 'pass' : '')
  const tests = cases.split(';').map((pair) => {
    const [args, expected] = pair.split('=>')
    return [prefix ? `${id}(${args})` : args, expected]
  })
  const section = modules.at(-1)
  const item = {
    id,
    title,
    theory,
    example,
    task,
    starter,
    solution,
    tests,
    hint,
    kind,
    difficulty,
    topic: kind === 'Lesson' ? section.title : '',
  }
  if (kind === 'Lesson') section.lessons.push(item)
  items.push(item)
}

module('Python Fundamentals', 'Write your first program and work with values, types and text.')
lesson(
  'Hello, Python!',
  'Python reads statements from top to bottom. Text goes inside matching quotes. Give a value a name with =, then pass that name to print() to see it in the console. Lines starting with # are comments for humans.',
  `greeting = "Hello, Ada!"
print(greeting)  # Hello, Ada!`,
  'Create a variable named greeting containing exactly Hello, Python! Then print it. Run your code to see the output, then choose Check code.',
  'greeting',
  `greeting = "Hello, Python!"\nprint(greeting)`,
  `greeting=>'Hello, Python!';printed output=>'Hello, Python!'`,
  'Keep the name greeting in both lines. Replace Ada inside the quotes.',
)
lesson(
  'Variables & Data Types',
  'A name refers to a value. Python tracks the type of that value, not a fixed type for the name. Integers count whole items, floats represent decimals, and booleans record True or False. Quotes turn even digits into text.',
  `epochs = 12\nrate = 0.01\ntraining = False\nprint(type(rate))  # <class 'float'>`,
  'Set epochs to the integer 8, rate to the decimal 0.05 and training to True.',
  'epochs',
  `epochs = 8\nrate = 0.05\ntraining = True`,
  `epochs=>8;rate=>0.05;training=>True`,
  'Use a capital T and no quotes for the boolean.',
)
lesson(
  'Numbers & Operators',
  'Use * to multiply and ** to raise a number to a power. For example, 3 ** 2 means 3 * 3. Python evaluates powers before multiplication, then addition. / gives a decimal result. For positive numbers, // counts full groups and % gives the remainder.',
  `print(3 ** 2)  # 3 * 3 = 9\nsamples = 29\nbatch_size = 5\nfull_batches = samples // batch_size\nleftovers = samples % batch_size\nprint(full_batches, leftovers)  # 5 4`,
  'There are 137 samples and 16 fit in a batch. Use arithmetic to set full_batches and leftovers.',
  'full_batches',
  `samples = 137\nfull_batches = samples // 16\nleftovers = samples % 16`,
  'full_batches=>8;leftovers=>9',
  'Divide the same number twice, switching the operator.',
)
lesson(
  'Working with Strings',
  'Strings are immutable: methods return new text instead of changing the original. Chain methods from left to right. An f-string evaluates expressions inside braces, keeping numbers and text easy to combine.',
  `model = "  gpt ".strip().upper()\nlabel = f"Model: {model}"\nprint(label)  # Model: GPT`,
  'Set label to the text Model: BERT by trimming and uppercasing the string " bert " and inserting it into an f-string.',
  'label',
  `model = " bert ".strip().upper()\nlabel = f"Model: {model}"`,
  `label=>'Model: BERT';len(label)=>11`,
  'Use .strip() before .upper(). Keep the space after the colon.',
)
lesson(
  'Type Conversion',
  'Text from a form is still a string. Adding two strings joins them instead of doing math. Convert with int or float before computing. round(value, digits) rounds a result; binary floats can only approximate most decimal fractions.',
  `first = "12.5"\nsecond = "4"\naverage = (float(first) + int(second)) / 2\nprint(average)  # 8.25`,
  'Convert "42.5" and "8" into numbers. Set average to their arithmetic mean rounded to one decimal place.',
  'average',
  `average = round((float("42.5") + int("8")) / 2, 1)`,
  'average=>25.2;average > 25=>True',
  'Python rounds exact ties to the nearest even last digit. Use parentheses around the sum.',
)
lesson(
  'Comparisons & Booleans',
  'Use == to compare and = to assign. Both sides of and must be true; or needs at least one true side. not reverses a truth value. A chained comparison checks two bounds at once.',
  `score = 0.9\nblocked = True\npublish = score >= 0.7 and not blocked\nprint(publish)  # False`,
  'Set score to 0.82 and blocked to False. Define publish as true only when score is at least 0.8 and blocked is false.',
  'publish',
  `score = 0.82\nblocked = False\npublish = score >= 0.8 and not blocked`,
  'score=>0.82;blocked=>False;publish=>True',
  'Combine a threshold comparison with not blocked.',
)

module('Control Flow & Functions', 'Make decisions, repeat work and build reusable functions.')
lesson(
  'Your First Function',
  'def names a reusable recipe. The parameters in parentheses receive inputs each time you call it. A colon starts the body; indent each body line four spaces. return sends a value to the caller and exits. Printing alone returns nothing useful.',
  `def double(x):\n    return x * 2\n\nprint(double(4))  # 8`,
  'Return the cost of count requests at price per request. Do not print instead of returning.',
  'cost(count, price)',
  'return count * price',
  '3, 2=>6;0, 7=>0;4, 0.5=>2.0',
  'Use both parameter names in one multiplication expression.',
)
lesson(
  'If, Elif & Else',
  'The first matching branch runs. Later branches are skipped, so check the highest threshold first when conditions overlap. An else covers all remaining values.',
  `if speed > 60:\n    print("fast")\nelif speed > 0:\n    print("moving")\nelse:\n    print("still")`,
  'Return "high" for scores >= 90, "mid" for scores >= 60 but below 90, otherwise "low".',
  'band(score)',
  `if score >= 90:\n    return "high"\nif score >= 60:\n    return "mid"\nreturn "low"`,
  `90=>'high';89=>'mid';60=>'mid';0=>'low'`,
  'A return exits immediately, so the second if only sees values below 90.',
)
lesson(
  'For Loops & Ranges',
  'A square is a number multiplied by itself. In Python, ** means "raised to the power of", so 3 ** 2 is 3 * 3, or 9. A for loop visits each number in turn. range(1, 4) gives 1, 2 and 3, stopping before 4. Use += to add each square to a running total.',
  `total = 0\nfor i in range(1, 4):\n    square = i ** 2  # same as i * i\n    total += square  # total = total + square\nprint(total)  # 1 + 4 + 9 = 14`,
  'Return the sum of the squares from 1 through n inclusive. For example, squares(3) returns 14. For n = 0 return 0.',
  'squares(n)',
  `total = 0\nfor i in range(1, n + 1):\n    total += i ** 2\nreturn total`,
  '3=>14;0=>0;5=>55',
  'Use n + 1 as the stopping point so the loop includes n. Return the total after the loop. Use ** for powers, not ^ (bitwise XOR).',
)
lesson(
  'While Loops',
  'A while loop checks its condition before every iteration. Choose it when you know when to stop but not how many steps it will take. Make sure each pass moves toward termination.',
  `n = 5\nwhile n > 0:\n    print(n)\n    n -= 1`,
  'How many doublings does it take to reach or exceed target from a positive start? Return the count.',
  'growth(start, target)',
  `steps = 0\nwhile start < target:\n    start *= 2\n    steps += 1\nreturn steps`,
  '2, 9=>3;4, 4=>0;1, 16=>4',
  'Keep separate variables for current size and number of steps.',
)
lesson(
  'Break, Continue & Return',
  'continue skips the rest of this iteration. break exits only the innermost loop. return exits the whole function. When searching, put the fallback after the loop so every candidate gets a chance.',
  `for char in "a3b":\n    if char.isdigit():\n        print(char)\n        break`,
  'Return the first uppercase character in text or None if none exists.',
  'capital(text)',
  `for char in text:\n    if char.isupper():\n        return char\nreturn None`,
  `'pyAI'=>'A';'123'=>None;''=>None`,
  'Call .isupper() on each character, not the whole string.',
)
lesson(
  'Defaults & Scope',
  'Each function call gets local names. A default supplies an argument when the caller omits it. Defaults are created once when def executes: avoid shared mutable lists as defaults. Callers can override individual arguments by name.',
  `def power(x, exponent=2):\n    return x ** exponent\nprint(power(3), power(3, exponent=3))`,
  'Return a price after applying a discount fraction, rounded to two places. Default to 10% off.',
  'discount(price, fraction=0.1)',
  'return round(price * (1 - fraction), 2)',
  '100=>90.0;80, fraction=0.25=>60.0;19.99=>17.99',
  'Multiply by the fraction you keep, not the fraction you remove.',
)

module('Data Structures', 'Choose lists, tuples, sets and dictionaries for real data.')
lesson(
  'Lists & Slicing',
  'Lists preserve order. Index zero is first and -1 is last. A slice [start:stop:step] excludes stop and makes a new list. Missing bounds run to the edges. Unlike direct indexing, a slice tolerates short inputs.',
  `xs = [4, 7, 9]\nprint(xs[:2], xs[::-1])`,
  'Return the last three values in reverse order, or all reversed if shorter.',
  'recent(values)',
  'return values[-3:][::-1]',
  '[1,2,3,4]=>[4,3,2];[5]=>[5];[]=>[]',
  'Take a suffix before reversing it.',
)
lesson(
  'Growing a List',
  'append adds one item in place and returns None. extend adds each item from another iterable. If you build a new list while reading the old one, you avoid skipping elements through mutation.',
  `out = []\nfor x in [1, 2]:\n    out.append(x * 10)`,
  'Collect all nonempty strings after trimming whitespace, keeping duplicates and order.',
  'clean(lines)',
  `out = []\nfor line in lines:\n    line = line.strip()\n    if line:\n        out.append(line)\nreturn out`,
  `[' a ', ' ', 'a']=>['a','a'];[]=>[];['0']=>['0']`,
  'Empty strings are false in a condition.',
)
lesson(
  'Tuples & Unpacking',
  'A tuple groups fields in a fixed order. Unpacking binds multiple names at once. zip pairs corresponding items and stops at the shortest input. Use strict=True if a length mismatch should raise an error.',
  `for key, value in zip(["a"], [2]):\n    print(key, value)`,
  'Return a list of (name, score) tuples for matching positions, ignoring extras.',
  'pair(names, scores)',
  'return list(zip(names, scores))',
  `['a','b'], [1,2]=>[('a',1),('b',2)];[], [1]=>[];['x'], [4,5]=>[('x',4)]`,
  'zip returns an iterator. Convert it to a list.',
)
lesson(
  'Dictionary Lookups',
  'Dictionaries associate unique hashable keys with values. Direct indexing raises KeyError for missing keys. get(key, default) provides a fallback without inserting it. Lookup usually takes constant time.',
  `stock = {"pen": 4}\nprint(stock.get("book", 0))`,
  'Given prices and a list of items, return total price. Count repeats and ignore unknown items.',
  'bill(prices, items)',
  `total = 0\nfor item in items:\n    total += prices.get(item, 0)\nreturn total`,
  `{'a':2}, ['a','a','b']=>4;{}, []=>0;{'x':7}, ['x']=>7`,
  'A missing item contributes zero.',
)
lesson(
  'Sets & Membership',
  'A set stores unique hashable values. Intersection (&) keeps common members and subtraction (-) removes members. Sets do not guarantee iteration order; sorted returns a predictable list.',
  `a = {2, 3, 4}\nprint(sorted(a - {3}))`,
  'Return a sorted list of unique tags shared by both lists.',
  'shared(left, right)',
  'return sorted(set(left) & set(right))',
  `['z','a','a'],['a','z']=>['a','z'];[],['a']=>[];[1,2],[3]=>[]`,
  'Convert both inputs to sets before applying &.',
)
lesson(
  'Comprehensions',
  'A comprehension combines a transformation with a loop and optional filter. Read it as: produce this expression for each item that passes the condition. A dictionary comprehension uses key: value pairs.',
  `print([x**2 for x in range(5) if x % 2])`,
  'Return a dictionary mapping each word of length at least 3 to its length.',
  'lengths(words)',
  'return {w: len(w) for w in words if len(w) >= 3}',
  `['AI','cat','code']=>{'cat':3,'code':4};[]=>{};['abc','abc']=>{'abc':3}`,
  'Use curly braces with a colon, not a set literal.',
)

module('Practical Python', 'Read files, transform API responses and handle failures.')
lesson(
  'Modules & Imports',
  'Modules organize reusable code. import math makes names available under math. The standard library ships with Python; third-party packages normally need installation in your environment. Here the browser supplies Python and its core library.',
  `import math\nprint(math.sqrt(25))`,
  'Return the number of pages needed for n items at positive size per page. Round up.',
  'pages(n, size)',
  `import math\nreturn math.ceil(n / size)`,
  '11, 5=>3;0, 2=>0;12, 4=>3',
  'Look for the opposite of floor in math.',
)
lesson(
  'Exceptions',
  'A failed conversion raises an exception. Wrap only the operation you expect to fail in try, then catch the specific failures. Catching everything can hide programming mistakes.',
  `try:\n    print(int("x"))\nexcept ValueError:\n    print("Not a number")`,
  'Return int(value) or None on invalid text or unsupported types like None.',
  'parse(value)',
  `try:\n    return int(value)\nexcept (ValueError, TypeError):\n    return None`,
  `'12'=>12;'bad'=>None;None=>None;0=>0`,
  'One except clause can take a tuple of exception classes.',
)
lesson(
  'Files & Context Managers',
  'with closes a file even if processing fails. open(path, encoding="utf-8") reads text on disk. StringIO offers the same reading interface for a string, so we can test without your filesystem. Iteration reads one line at a time.',
  `from io import StringIO\nwith StringIO("a\\nb") as file:\n    print(file.readline().strip())`,
  'Use StringIO to count nonblank lines that are not comments. Comments begin with # after optional spaces.',
  'line_count(text)',
  `from io import StringIO\nwith StringIO(text) as file:\n    return sum(1 for line in file if line.strip() and not line.lstrip().startswith("#"))`,
  `'a\\n # hi\\nb'=>2;''=>0;' \\n#'=>0`,
  'A generator inside sum can yield 1 per qualifying line.',
)
lesson(
  'CSV Tables',
  'Comma splitting fails when a quoted field contains a comma. csv.DictReader treats the header row as field names and yields one dictionary per record. Values are text until you convert them.',
  `import csv\nrows = csv.DictReader(["id,n", "a,2"])\nprint(next(rows)["n"])`,
  'Read CSV text with name,units columns and return the sum of integer units.',
  'units(text)',
  `import csv, io\nreturn sum(int(r["units"]) for r in csv.DictReader(io.StringIO(text)))`,
  `'name,units\\na,2\\nb,5'=>7;'name,units'=>0;'name,units\\n"a,b",3'=>3`,
  'Pass a text stream, not the raw string, to DictReader.',
)
lesson(
  'JSON & API Responses',
  'HTTP APIs often send JSON. json.loads decodes a response string into nested dictionaries, lists and primitives. JSON null becomes None. Keep fetching separate from parsing so a local response fixture can test the logic.',
  `import json\nobj = json.loads('{"ok":true}')\nprint(obj["ok"])`,
  'Decode a JSON object and return names from its results array in order. A missing results key means no names.',
  'names(payload)',
  `import json\nreturn [row["name"] for row in json.loads(payload).get("results", [])]`,
  `'{"results":[{"name":"Ada"}]}'=>['Ada'];'{}'=>[];'{"results":[]}'=>[]`,
  'Decode once, then apply get on the outer dictionary.',
)
lesson(
  'Patterns with Regex',
  'Regular expressions describe text patterns. A raw string keeps backslashes intact. findall returns all non-overlapping matches; a capturing group returns only that part. Use explicit boundaries if partial matches would be invalid.',
  `import re\nprint(re.findall(r"ID-(\\d+)", "ID-42"))`,
  'Extract every # followed by one or more ASCII letters, digits or underscores. Return the tag text without #, preserving case.',
  'tags(text)',
  `import re\nreturn re.findall(r"#([a-zA-Z0-9_]+)", text)`,
  `'#AI #py_3'=>['AI','py_3'];'none'=>[];'#x-y #'=>['x']`,
  'Put the character class inside parentheses and the # outside.',
)

module('Object-Oriented Python', 'Design classes, iterators and testable interfaces.')
lesson(
  'Classes & Instances',
  'A class defines behavior. Calling the class creates an instance; __init__ sets its initial state. self is the particular instance receiving a method call. Instance attributes keep independent objects from sharing state accidentally.',
  `class User:\n    def __init__(self, name):\n        self.name = name\nprint(User("Jo").name)`,
  'Define Counter(start) with a value attribute and a tick() method that increments and returns the new value.',
  'Counter',
  `class Counter:\n    def __init__(self, start):\n        self.value = start\n\n    def tick(self):\n        self.value += 1\n        return self.value`,
  `Counter(5).value=>5;Counter(0).tick()=>1;(lambda c: [c.tick(),c.tick()])(Counter(3))=>[4,5]`,
  'Store start on self, then update that same attribute.',
)
lesson(
  'Data Classes',
  'Type hints document intended values but do not automatically enforce them. @dataclass generates an initializer, readable representation and equality from annotated attributes. Put required fields before fields with defaults.',
  `from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int = 0`,
  'Define a dataclass named Job with name (str) and retries (int, default 2).',
  'Job',
  `from dataclasses import dataclass\n@dataclass\nclass Job:\n    name: str\n    retries: int = 2`,
  `Job('a').retries=>2;Job('b', 1).name=>'b';Job('x') == Job('x')=>True;hasattr(Job,'__dataclass_fields__')=>True`,
  'The decorator belongs on the line directly above class.',
)
lesson(
  'Functions as Values',
  'A function can be passed like any other object. sorted takes a key function evaluated once per item, and retains input order for equal keys. A lambda is a short anonymous function with a single expression.',
  `print(sorted(["bbb","aa"], key=len))`,
  'Sort (name, points) pairs by descending points and then ascending name. Return a list.',
  'ranking(rows)',
  `return sorted(rows, key=lambda r: (-r[1], r[0]))`,
  `[('b',2),('a',2),('z',3)]=>[('z',3),('a',2),('b',2)];[]=>[];[('x',-2),('y',0)]=>[('y',0),('x',-2)]`,
  'Negate the numeric part of a tuple key instead of reversing both fields.',
)
lesson(
  'Generators & Streams',
  'yield pauses a function and remembers its local state. next resumes it. This lets consumers pull one result at a time instead of building an entire output list. A generator is exhausted after one pass.',
  `def up(n):\n    for i in range(n):\n        yield i\nprint(next(up(3)))`,
  'Define batches(xs, size) as a generator yielding consecutive list slices of positive size, including a short final slice.',
  'batches',
  `def batches(xs, size):\n    for i in range(0, len(xs), size):\n        yield xs[i:i+size]`,
  `list(batches([1,2,3],2))=>[[1,2],[3]];list(batches([],1))=>[];next(batches([4,5],1))=>[4]`,
  'Use the third range argument as your step.',
)
lesson(
  'Decorators',
  'A decorator receives a function and returns a replacement. A nested wrapper remembers the original through a closure. *args collects positional inputs and **kwargs collects named inputs. Forward both to preserve calling conventions.',
  `def loud(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs).upper()\n    return wrapper`,
  'Define twice(fn) returning a wrapper that doubles the numeric result of a single call to fn.',
  'twice',
  `def twice(fn):\n    def wrapper(*args, **kwargs):\n        return 2 * fn(*args, **kwargs)\n    return wrapper`,
  `twice(len)('abc')=>6;twice(pow)(2,3)=>16;twice(round)(1.26, ndigits=1)=>2.6`,
  'Return the wrapper itself, not wrapper().',
)
lesson(
  'Testing Edge Cases',
  'An assertion checks a claim and raises AssertionError when false. Test typical values, boundaries and invalid inputs separately. Assertions can be disabled by the interpreter, so use explicit exceptions for production input validation.',
  `assert abs(-3) == 3\nassert abs(0) == 0`,
  'Write check_abs(fn) returning True if fn agrees with abs on -3, 0 and 2, otherwise False. Your tests should reject a function that just returns its input.',
  'check_abs',
  `def check_abs(fn):\n    return all(fn(x) == abs(x) for x in (-3, 0, 2))`,
  `check_abs(abs)=>True;check_abs(lambda x:x)=>False;check_abs(lambda x:abs(x) or 1)=>False;check_abs(lambda x:-x)=>False`,
  'all stops at the first false comparison.',
)
