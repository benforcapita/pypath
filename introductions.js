export const introductions = {
  greeting: [
    'Store a message in a variable and display it with print().',
    'Printing lets you see what your program is doing, one line at a time.',
  ],
  epochs: [
    'Choose between whole numbers, decimals and booleans.',
    'A training run needs a count of rounds, a learning rate and an on/off switch. Each represents a different kind of information.',
  ],
  full_batches: [
    'Calculate how many full groups fit and how much is left.',
    'When you process images in batches, the last few images still need a turn.',
  ],
  label: [
    'Clean up text and insert it into a formatted string.',
    'A name entered with extra spaces should still look right on a welcome screen.',
  ],
  average: [
    'Convert numeric text before doing arithmetic.',
    'A checkout form sends text. Adding two text prices can join their digits instead of adding their values.',
  ],
  publish: [
    'Combine comparisons with and, or and not.',
    'Publishing a post may depend on both a passing score and whether it was blocked.',
  ],
  cost: [
    'Write a function that returns a result.',
    'Returning a price lets another part of your program use it to calculate tax or a discount.',
  ],
  band: [
    'Use ordered conditions to pick one outcome.',
    'A high score also passes a lower cutoff. Checking in the wrong order puts it in the wrong group.',
  ],
  squares: [
    'Loop over a range and keep a running total.',
    'The same loop can add three scores or three thousand without rewriting the calculation.',
  ],
  growth: [
    'Repeat an action until a condition changes.',
    'You can count how many times a dataset must double without knowing the answer in advance.',
  ],
  capital: [
    'Choose when to skip an item, leave a loop or return a result.',
    'A search for the first match can stop as soon as it succeeds.',
  ],
  discount: [
    'Give a function a default value that callers can override.',
    'A store can apply its usual discount automatically and still support special offers.',
  ],
  recent: [
    'Select and reverse part of a list using slices.',
    'A chat preview can show the latest messages first without changing the full history.',
  ],
  clean: [
    'Build a new list by appending selected items.',
    'Cleaning a file into a separate list keeps the original records available for comparison.',
  ],
  pair: [
    'Pair items by position and unpack the pairs.',
    'A leaderboard needs to keep each name attached to the right score.',
  ],
  bill: [
    'Look up values in a dictionary and handle missing keys.',
    'A missing product code should not bring an entire price report to a halt.',
  ],
  shared: [
    'Use sets to find unique items and shared values.',
    'Two playlists can share a song even if one listener played it ten times.',
  ],
  lengths: [
    'Filter and transform values in a comprehension.',
    'You can build a vocabulary of useful words and their lengths in one pass.',
  ],
  pages: [
    'Import a module and call its functions.',
    'The math library can round a page count up so the last few results still fit.',
  ],
  parse: [
    'Catch the specific errors a conversion can raise.',
    'One invalid entry should not prevent you from reading the rest of a form.',
  ],
  line_count: [
    'Read a text stream inside a context manager.',
    'Processing a file one line at a time saves memory, and the context manager closes it afterward.',
  ],
  units: [
    'Read CSV records by column name.',
    'A product name can contain a comma. A CSV reader keeps that name in one field.',
  ],
  names: [
    'Decode JSON and navigate nested records.',
    'A search API returns structured text. Decoding it lets you extract just the names your app needs.',
  ],
  tags: [
    'Extract matching text with a regular expression.',
    'You can collect hashtags or order IDs from messages without knowing where they appear.',
  ],
  Counter: [
    'Create objects that each remember their own state.',
    'Two shoppers can use the same cart design without sharing their purchases.',
  ],
  Job: [
    'Define a record with a dataclass and default fields.',
    'A job queue needs consistent records that are easy to create, inspect and compare.',
  ],
  ranking: [
    'Pass a function to sorted() to control ordering.',
    'A leaderboard can put higher scores first and still sort tied names alphabetically.',
  ],
  batches: [
    'Yield one result at a time from a generator.',
    'A photo processor can start work before every batch is ready.',
  ],
  twice: [
    'Wrap a function to change its behavior.',
    'One wrapper can add timing or logging to several functions without rewriting them.',
  ],
  check_abs: [
    'Test normal inputs, boundaries and counterexamples.',
    'A function that simply returns its input looks like absolute value until you test a negative number.',
  ],
  largest: [
    'Track a running maximum and analyze the work it takes.',
    'Finding the highest reading does not require sorting or storing a second copy of the data.',
  ],
  frequency: [
    'Count occurrences in a dictionary.',
    'A word tally avoids rereading a whole document for every word you want to count.',
  ],
  has_pair: [
    'Move two indices toward each other in sorted data.',
    'You can find two prices that fit a budget without trying every combination.',
  ],
  lower_bound: [
    'Halve a sorted search interval to find an insertion point.',
    'A sorted directory can contain millions of names. Each comparison can rule out half the remaining entries.',
  ],
  undo: [
    'Choose between last-in-first-out and first-in-first-out storage.',
    'An undo button should reverse the latest change, while a print queue usually serves the oldest job first.',
  ],
  fib: [
    'Break a problem into smaller cases and reuse results.',
    'Without reuse, a short recursive function can spend most of its time repeating identical calculations.',
  ],
  mean: [
    'Compute an average without confusing zero with missing data.',
    'Zero degrees is a real measurement. Dropping it changes the average.',
  ],
  latency: [
    'Find the median of an odd or even number of readings.',
    'One very slow request can pull the mean far above what most users experience.',
  ],
  totals: [
    'Accumulate totals by category.',
    'A spending report needs a separate total for each department, including refunds.',
  ],
  dot: [
    'Multiply matching vector coordinates and add the products.',
    'The calculation behind a shopping bill also lets a model combine features into one score.',
  ],
  scale: [
    'Rescale measurements using training data bounds.',
    'A feature measured in thousands can overwhelm one measured in tenths when you compare distances.',
  ],
  split: [
    'Divide ordered observations into training and test sets.',
    'A sales forecast is only a fair test if the model has not seen the future sales it must predict.',
  ],
  predict: [
    'Calculate a linear prediction with a weight and a bias.',
    'A delivery quote combines a fixed starting fee with a charge per mile.',
  ],
  mse: [
    'Measure prediction error by averaging squared differences.',
    'Overestimates and underestimates should not cancel each other and make an inaccurate model look perfect.',
  ],
  step: [
    'Update a model weight using a loss gradient.',
    'The gradient tells you which direction to move, and the learning rate controls how far.',
  ],
  nearest: [
    'Predict a label using the closest known example.',
    'A similar house with a known sale price gives you a starting point for estimating a new one.',
  ],
  classify: [
    'Turn a score into a probability and apply a threshold.',
    'A spam filter needs a rule for deciding which messages to move out of the inbox.',
  ],
  metrics: [
    'Distinguish precision from recall.',
    'You need to know both how many alerts are right and how many real cases the system misses.',
  ],
  neuron: [
    'Combine weighted inputs, add a bias and apply ReLU.',
    'A nonlinear activation lets stacked layers represent patterns that a single straight line cannot fit.',
  ],
  softmax: [
    'Turn raw scores into probabilities without overflowing.',
    'A language model needs comparable probabilities even when its token scores are very large.',
  ],
  encode: [
    'Map text tokens to integer IDs using a vocabulary.',
    'A model needs a consistent way to look up the same token every time it appears.',
  ],
  pool: [
    'Average corresponding dimensions across vectors.',
    'A search system can compare sentences of different lengths when each has a fixed-size representation.',
  ],
  attend: [
    'Combine value vectors using attention weights.',
    'When interpreting a word, nearby and earlier words can contribute different amounts of context.',
  ],
  decode: [
    'Choose the highest-scoring token and stop at an end marker.',
    'A text generator needs rules for both picking the next word fragment and knowing when to stop.',
  ],
  chunks: [
    'Split a document into overlapping passages.',
    'A sentence that crosses a passage boundary can lose its meaning if the two chunks share no context.',
  ],
  cosine: [
    'Compare vector directions independently of length.',
    'Two documents can point toward the same topic even when one has much larger feature counts.',
  ],
  search: [
    'Rank stored vectors against a query and keep the best matches.',
    'A search assistant can retrieve a few useful passages instead of sending an entire library to a model.',
  ],
  two_hops: [
    'Follow two directed relationships and remove repeated results.',
    'A friend-of-a-friend suggestion should appear once, even if several people connect you.',
  ],
  prompt: [
    'Assemble a question with numbered source passages.',
    'Source labels give readers a way to check whether an answer is supported by the retrieved evidence.',
  ],
  recall: [
    'Measure how much relevant evidence appears in the first k results.',
    'If the right source never reached the model, improving retrieval may help more than rewriting the prompt.',
  ],
}
