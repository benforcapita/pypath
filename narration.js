export const narration = {
  greeting:
    "Welcome to Python! Let's make the computer say hello. Write the name greeting, a single equals sign, and your message in quotes. Now put greeting inside the parentheses of print. Python looks up the name and displays the message, without the quotes.",
  epochs:
    'Imagine training a model. Eight rounds is a whole number, so use an integer. A learning rate of zero point zero five is a decimal, or float. And to say whether training is active, use a boolean. True and False start with capital letters, without quotes.',
  full_batches:
    'Picture packing twenty nine photos into envelopes that hold five each. You fill five envelopes, and four photos are left over. In Python, two forward slashes give you the number of full groups. The percent sign gives you what remains.',
  label:
    'Suppose a user types their name with extra spaces. Call strip to trim the edges, then upper to capitalize the letters. Both methods give you new strings. To put the cleaned name in a message, start the string with the letter F and put the name inside braces.',
  average:
    'A form might give you the text twelve, not the number twelve. Add two copies of that text and you get the digits one, two, one, two. Convert both to integers first, and you get twenty four. For decimal text, use float instead.',
  publish:
    'Imagine a post needs a high score and a safety review. With and, both checks must pass. With or, just one would be enough. Use not to flip a boolean. And remember, a single equals sign assigns a value. Two equals signs compare values.',
  cost: 'Think of a function as a little machine. You give it the number of requests and a price. Inside the machine, those inputs have names called parameters. Multiply them, then return the total. Printing would show the price, but returning lets another calculation use it.',
  band: 'Imagine sorting exam scores into bands. If you check for sixty first, a score of ninety five could land in the middle band. Check the highest cutoff first. Python runs the first matching branch, then skips the rest of that chain.',
  squares:
    "Want to add the numbers one through three? Start a total at zero. Loop over range, starting at one and stopping at four. Four itself isn't included. After each pass, your total grows, from one, to three, to six. Return only after the loop ends.",
  growth:
    "Suppose your audience doubles each week. Starting at two, you reach four, then eight, then sixteen. That's three doublings to pass ten. A while loop checks the goal before every pass. Update your audience and your counter inside the loop so it can finish.",
  capital:
    "When scanning a message, continue means skip this character and try the next one. Break means leave the loop. Return means leave the whole function with an answer. If you're looking for the first capital letter, only report failure after you've checked every character.",
  discount:
    'Imagine your store usually gives ten percent off. Set that fraction as a default parameter, and callers only need to provide the price. They can still request a different discount by name. Python creates the default once, when it defines the function, not on every call.',
  recent:
    'Imagine a list of messages, oldest first. Index zero is the oldest. Negative one is the newest. A slice starting at negative three takes the last three messages, even if fewer exist. A second slice with a step of negative one reverses their order.',
  clean:
    "Start with an empty list and visit each line. Trim the whitespace, skip empty strings, and append the rest. Append changes the list itself. Don't assign its result back to your list, or you'll replace the list with the special value None.",
  pair: 'Imagine two columns, names and scores. Zip pairs the first name with the first score, then the second name with the second score. Each pair is a tuple. By default, zip stops when either column runs out. Wrap it in list to keep the pairs.',
  bill: 'Think of a dictionary as a price list. A product name is the key, and its price is the value. Looking up an unknown key directly raises an error. With get, you can specify a fallback price of zero without adding that product to the dictionary.',
  shared:
    "Two playlists can share many songs, including repeats. Convert each playlist to a set so each song appears once. The ampersand takes their intersection, keeping only songs found in both. Sets don't promise a particular order, so sort the result for display.",
  lengths:
    'A comprehension describes a collection in one expression. Imagine making a dictionary of word lengths. Inside curly braces, write the word, a colon, and its length. Then say where the words come from. Add an if at the end to leave out short words.',
  pages:
    "Eleven photos, five per page. Two full pages aren't enough, because one photo still needs a page. Import Python's math module and use its ceiling function to round the quotient up to three. Modules let you reuse tools without writing them from scratch.",
  parse:
    "What happens if someone enters apple where you expect an integer? Python raises a value error. Put the conversion inside a try block and handle that specific error with except. Keep the try block small so unrelated problems don't get mistaken for invalid input.",
  line_count:
    'Open a file with a with statement, and Python closes it when you leave the block, even if an error interrupts you. A loop reads one line at a time. For practice, String I O lets a string behave like a file without touching your disk.',
  units:
    "Imagine a product name that contains a comma. Splitting every line at every comma would break that name in two. Python's C S V reader understands quoted fields. Its dictionary reader uses the headers as keys, but remember to convert numeric text before adding it.",
  names:
    "A web service often sends back structured text called JSON. Python's JSON module decodes that text into familiar values, like lists and dictionaries. The JSON value null becomes None. Once decoded, look up the results list, then visit each record to collect its name.",
  tags: 'A regular expression describes a pattern. To find hashtags, match the hash symbol, then a group of allowed characters. A plus sign means one or more. Put parentheses around just the part you want to keep, and find all returns the matching groups.',
  Counter:
    "Think of a class as a blueprint for counters. Every counter starts with its own value. Inside a method, self refers to the particular counter you're using. When you add one to its value, the other counters stay exactly where they were.",
  Job: "A data class saves you from writing the same setup code for every record. Declare the required fields first, then the ones with defaults. Python generates a constructor and a way to compare records. The type hints describe expected values, but don't enforce them automatically.",
  ranking:
    "When two players tie, how do you decide who comes first? Give sorted a function that returns a pair. Use negative points first, then the player's name. Higher scores now sort first, while tied names still go from A to Z. The original list stays unchanged.",
  batches:
    'Imagine a photo library too large to process all at once. A generator can yield one batch and pause. The next time you ask for data, it resumes right where it left off. Unlike return, yield lets a function produce more values later.',
  twice:
    'A decorator takes a function and gives you a new function. Think of it as a wrapper around a service. The wrapper can forward the inputs, call the original once, and change the result. Return the wrapper itself so the caller can decide when to run it.',
  check_abs:
    "Suppose you're testing absolute value. Positive examples alone won't catch a function that simply returns its input. Try a negative number, zero, and a positive number. An assertion raises an assertion error when its condition is false. Each case should catch a different possible mistake.",
  largest:
    "Imagine finding the tallest person in a line. You only need to remember the tallest person so far. Double the number of people and you roughly double the work. That's linear time. The amount you remember stays the same. That's constant extra space.",
  frequency:
    'How often does each word appear in a book? Instead of reading the entire book again for each word, keep a tally. A dictionary stores one count per distinct word. You trade a little memory for the ability to count everything in one pass.',
  has_pair:
    "Put one finger at each end of a sorted list. Add the two values. If the sum is too small, move the left finger right to find something larger. If it's too big, move the right finger left. Stop before your fingers meet.",
  lower_bound:
    "Looking up a name in a sorted directory? Start in the middle. If the name you see comes too early, discard that entry and everything before it. Otherwise, keep that position as a candidate. Each comparison cuts the search roughly in half. That's logarithmic time.",
  undo: "Think of a stack of plates. The plate you added last is the first one you remove. That's exactly how undo works. A queue is different. Picture a line at a coffee shop, where the first person to arrive gets served first.",
  fib: 'The Fibonacci sequence starts with zero and one. Each new value adds the previous two. A recursive solution needs a base case, or it keeps calling itself. Caching avoids solving the same problem twice. Or, just move forward while remembering the last two numbers.',
  mean: "Imagine a temperature sensor. Zero degrees is a real reading. A missing reading tells you nothing. If you filter out every value that behaves like false, you'll lose both. Instead, remove only None. Divide the sum by the number of readings you actually kept.",
  latency:
    'Imagine three requests taking one, two, and ninety nine seconds. Their average is thirty four seconds, but two requests finished almost instantly. Sort the values and take the middle one. That median of two seconds is much less sensitive to the unusually slow request.',
  totals:
    "To summarize spending by department, imagine one envelope per team. Read each transaction, find the team's envelope, and update its total. A dictionary can do this without storing every receipt. Add refunds as negative amounts so the total reflects actual spending.",
  dot: "Think of a shopping basket. One vector holds quantities, another holds prices in the same order. Multiply each quantity by its price, then add those products. That's a dot product. In machine learning, the quantities become features and the prices become weights.",
  scale:
    'A distance calculation can be dominated by a feature with big numbers. To rescale it, subtract the training minimum and divide by the training range. Keep those same limits for new examples. A value above the old maximum can legitimately produce a result greater than one.',
  split:
    "Imagine forecasting tomorrow's sales. You wouldn't let a model look at next week's numbers during training. Keep the earliest records for learning, use later observations to tune your choices, and set aside the final stretch for an honest test. That's how you avoid leaking the future.",
  predict:
    "Imagine a delivery service with a base fee of three dollars, plus two dollars per mile. Four miles costs eleven dollars. That's a linear model. The rate per mile is the weight, and the base fee is the bias. Training estimates both from examples.",
  mse: 'Suppose a model misses one target by two above, and another by two below. The errors average to zero, even though both predictions are wrong. Square each error first, then average. Now the loss is four. Larger mistakes count more heavily with this measure.',
  step: 'Picture standing on a hill in fog. The gradient points uphill, toward higher loss. To improve your model, take a small step in the opposite direction. The learning rate sets that step size. Too small and progress crawls. Too large and you may overshoot the bottom.',
  nearest:
    "Imagine a new house with an unknown price. Find the most similar house with a known price and borrow its label. That's a nearest neighbor prediction. With one feature, absolute difference measures distance. More features make the choice of scale especially important.",
  classify:
    'A logistic classifier starts with a score. The sigmoid function turns it into a number between zero and one. A score of zero maps to one half. Compare that probability with a threshold. Raise the threshold and the model becomes more selective about positive predictions.',
  metrics:
    "Imagine a spam filter that flags eight messages. Six really are spam. Precision asks how many flags were right. That's six out of eight. If ten spam messages arrived in total, recall asks how many you caught. That's six out of ten.",
  neuron:
    'A neuron multiplies inputs by weights, adds them up, and includes a bias. Then it applies an activation function. One common choice, called ray loo, keeps positive values and replaces negative ones with zero. This simple bend lets a network learn more than a straight line.',
  softmax:
    'A language model gives each possible next token a score. Softmax turns those scores into probabilities that add up to one. First subtract the largest score from every value. This keeps the exponentials manageable, without changing the final probabilities.',
  encode:
    "Before a language model reads text, a tokenizer breaks it into pieces. Each piece gets a number from a vocabulary. A word might become one token or several. We'll start with a simpler version. Split on whitespace and reserve zero for words we haven't seen.",
  pool: 'An embedding represents a token as a list of numbers. To combine multiple embeddings, line them up like rows in a table. Average each column separately. The result is one vector of the same width. Notice what disappears when you average. The order of the words.',
  attend:
    "Imagine a query asking which earlier words matter. It compares itself with keys, then turns the scores into attention weights. Those weights decide how much each value contributes to the mixture. In a causal model, future words are hidden so the model can't peek ahead.",
  decode:
    'A language model predicts one token at a time. Greedy decoding always picks the highest scoring option. Sampling introduces variety by choosing according to probabilities. After each choice, the new token becomes part of the context. Stop at an end token or a length limit.',
  chunks:
    "Suppose a manual is too long to fit into one prompt. Cut it into smaller passages for search. Let neighboring passages share a few words, so an important phrase isn't split at a boundary. Keep the source and position of each passage for citations.",
  cosine:
    'Two arrows can point in exactly the same direction even if one is twice as long. Cosine similarity captures that idea. Divide the dot product by the product of the two lengths. Matching directions score one. A zero vector has no direction, so handle it separately.',
  search:
    'Imagine looking for an article by meaning rather than exact wording. Represent the question and the articles as vectors. If every vector has length one, a dot product gives cosine similarity directly. Rank those scores from highest to lowest and return the best matches.',
  two_hops:
    "Suppose Ada follows Ben, and Ben follows Cam. Starting at Ada, Cam is two hops away. In a graph, people are nodes and follows are directed edges. Visit each neighbor, then their neighbors. Collect results in a set so multiple paths don't create duplicates.",
  prompt:
    "A question answering system can search for evidence before generating a response. Include the most relevant passages in the prompt and label each source. This changes what the model sees, not its learned weights. Check the citations afterward. A source label alone doesn't prove a claim.",
  recall:
    'Suppose four documents are relevant, and the first five search results include three of them. Recall at five is three divided by four, or seventy five percent. Count each relevant document only once. Evaluate retrieval separately from the quality of the answer the model writes.',
}
