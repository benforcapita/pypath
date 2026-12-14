export const recaps = [
  {
    id: 'recap-basics',
    title: 'Build a checkout total',
    text: `Imagine writing the checkout for a tiny coffee shop. A customer orders three drinks at four dollars each. The order form sends you the text three, not the number three. Why does that matter? In Python, multiplying a string by four repeats the string four times. You could end up with four threes in a row instead of twelve dollars.

Convert the count to an integer first. Store the price as four hundred cents, also an integer. Multiply to get twelve hundred cents. Working in whole cents avoids small rounding surprises.

Now the shop offers free delivery on orders of ten dollars or more, but only for members. Compare the total with a thousand cents, then combine that comparison with the membership flag using the word and. A member with this order qualifies. A guest with exactly the same cart does not.

Try one more order in your head. Two drinks, four dollars each, and a member. Eight dollars is below the cutoff. The membership flag alone isn't enough. That's the habit to keep: check the type of each input, do the arithmetic, then make the decision.`,
  },
  {
    id: 'recap-flow',
    title: 'Trace a delivery estimate',
    text: `Suppose a delivery company wants to know how many trips a van needs. Each trip carries four boxes. You have nine boxes waiting. Let's trace the program without a screen.

Start a counter at zero. While there are boxes left, load up to four, subtract that number from the boxes waiting, and add one to the trip counter. After the first trip, five boxes remain. After the second, one remains. A final trip takes that last box. Now the condition is false, so we leave the loop and return three.

What if we had placed the return inside the loop? The function would have stopped after one trip. And what if there were no boxes at all? The loop would never start. That's why we initialize the counter before the loop.

One more detail. If capacity is zero, a trip makes no progress. Reject that input before entering the loop. Whenever you write a while loop, ask yourself what changes on every pass, and why the loop will eventually stop.`,
  },
  {
    id: 'recap-structures',
    title: 'Organize a music library',
    text: `You're building a music app. A listener plays a song called Blue, then Gold, then Blue again. Which Python collection should store the history?

A list keeps the order and both plays of Blue. A set would lose a play, but it's perfect for answering a different question. How many distinct songs did the listener hear? Just two.

Now you want play counts. Use a dictionary. Each song is a key, and its value is the number of plays. Start an unseen song at zero, then increment it. Blue finishes with two and Gold with one.

Suppose two artists both have a song called Blue. The title alone is no longer a good key. You can pair artist and title in a tuple, or use a unique track identifier. Now the counts stay separate.

Notice how the right collection changes with the question. Preserve history with a list, check membership with a set, and connect keys to values with a dictionary. You can use all three in the same application.`,
  },
  {
    id: 'recap-imports',
    title: 'Read a messy sales export',
    text: `A shop sends you a spreadsheet export. You need to add up the number of items sold. One product is called coffee, dark roast, with a comma in its name. Another row says unknown instead of a quantity. How do you keep both from corrupting your total?

First, open the file with a context manager. It closes the file for you, even if something goes wrong. Then use Python's C S V dictionary reader. It understands quoted fields, so the comma inside that product name doesn't create an extra column.

Next, convert the quantity to an integer. Keep just that conversion inside a try block. If the value is invalid, record the row number and reason. Don't silently count an unknown quantity as zero. Your report should say how many rows were excluded.

Finally, separate reading, validation, and calculation. You can now test the calculation with a few records in memory. If the shop switches to a web service tomorrow, you can replace the reader without rewriting the whole report.`,
  },
  {
    id: 'recap-objects',
    title: 'Design a reliable shopping cart',
    text: `Imagine two people shopping at the same time. One puts a book into their cart. The other person's cart should still be empty. That simple expectation makes a great test for a Python class.

Start with the behavior. A cart needs a way to add an item and a way to calculate a total. When you create each cart, initialize a fresh list on that instance. If you put one shared list on the class instead, adding a book can unexpectedly affect both shoppers.

Now test an empty cart, a single item, and two separate carts. Once those tests pass, think about performance. Perhaps the checkout screen asks for the total after every tap. You could keep a running total instead of adding every item each time. But now removing an item must update that total too.

That's the value of a small, stable interface. Your tests describe what customers should experience. You can change how the cart works inside, then run the same tests to catch behavior that changed by accident.`,
  },
  {
    id: 'recap-algorithms',
    title: 'Talk through an interview problem',
    text: `An interviewer asks you to find two numbers that add up to ten. The list is four, seven, three, six. Before writing code, ask whether you need the values or their positions, and whether you can use the same position twice.

Let's say you need two different positions. One solution checks every pair. That works, but doubling the list roughly quadruples the number of comparisons in the worst case.

Try a dictionary instead. When you see four, you need six. You haven't seen it, so store four and its position. Next comes seven. You need three, which isn't there yet. Store seven. Now you see three. You need seven, and it's already in the dictionary. You've found a pair.

Why check before storing? If the target were ten and the first number were five, you wouldn't want that five to match itself. Explain this detail aloud. The dictionary uses extra memory, but it brings the expected running time down to one pass through the list.`,
  },
  {
    id: 'recap-data',
    title: 'Audit a dashboard before trusting it',
    text: `A dashboard says average delivery time has dropped from thirty minutes to twenty. Before celebrating, ask what one row represents. Is it a delivery, a customer, or a tracking update? If a slow delivery creates more tracking updates, averaging the rows can give that delivery extra weight.

Use a delivery identifier to check for duplicates. Then inspect missing values. An unfinished delivery might have no duration yet. Replacing that missing value with zero makes the service look faster. Dropping all unfinished deliveries may also be misleading, especially during a busy period.

Next, compare the mean with the median. A few very long delays can pull up the mean even when most deliveries arrive on time. Report both, together with the number of completed and unfinished deliveries.

If you're building a prediction model, keep a final time period separate for testing. Learn any scaling limits from the earlier training records. Good analysis begins by understanding how the numbers were produced, not by choosing a fancy formula.`,
  },
  {
    id: 'recap-ml',
    title: 'Train a simple price predictor',
    text: `A print shop charges two dollars per poster. Let's pretend we don't know that price and learn it from an order. Two posters cost four dollars. Our first model guesses a dollar per poster, so it predicts two dollars. That's two dollars too low.

We square the error to measure loss. Negative two squared gives four. To improve the model, we need to know which direction lowers the loss. For this example, the gradient is twice the error times the poster count. That's negative eight.

Take a learning rate of one tenth. Subtracting one tenth of negative eight raises our price estimate from one dollar to one dollar and eighty cents. Now two posters cost three dollars and sixty cents in our model. Much closer.

That's one step of gradient descent. In practice, learn from many orders and check predictions on orders you held back. And if the shop charges a fixed setup fee, a rate per poster alone won't fit. You'll also need an intercept.`,
  },
  {
    id: 'recap-llm',
    title: 'Follow a token through a language model',
    text: `Consider the sentence, the musician sat down at the piano and began to play. How might a language model decide that play is a plausible next word?

First, a tokenizer turns the preceding text into small pieces. Each piece has an identifier. The model looks up a learned vector for each identifier and incorporates information about position.

Attention lets the current position draw information from earlier ones. Imagine a query comparing itself with keys for musician and piano. Those comparisons help determine how strongly to mix the corresponding value vectors. Different attention heads can learn different relationships. A causal mask prevents the model from reading ahead.

After many layers, the model produces a score for each possible next token. Softmax turns those scores into probabilities. Greedy decoding picks the highest score. Sampling can choose a different plausible continuation.

The selected token joins the context, and the process repeats. A fluent continuation can still be wrong. Predicting likely text isn't the same as checking a fact against evidence.`,
  },
  {
    id: 'recap-retrieval',
    title: 'Build an assistant that cites evidence',
    text: `A customer asks whether they can return a jacket after twenty days. Your assistant needs the store's current policy, not a plausible guess. Let's design a retrieval system.

Split policy documents into passages. Keep a source identifier and date with each one. Turn the passages and the question into vectors, then rank the passages by similarity. Check that the results cover jackets, not just a different product with a similar return policy.

Give the model the best passages with clear source labels. Ask for an answer supported by those passages. If the evidence is missing or contradictory, the assistant should say so. A citation is useful only if the source actually supports the claim.

Now evaluate two things separately. Did search find the correct policy? And given that policy, did the answer apply the right deadline and exceptions? If search missed the policy, rewriting the answer prompt may not help. Separating these two checks tells you which part of the system to improve.`,
  },
]
