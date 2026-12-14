import './advanced.js'
import { items } from './course.js'
import { recaps } from './recaps.js'
import { narration } from './narration.js'

// Each checkpoint follows one complete clip so questions never interrupt a sentence.
const scripts = [
  [
    [
      'A member buys two $4 drinks. Is delivery free?',
      'No, the total is too low',
      'Yes, membership is enough',
      'The $8 order misses the $10 minimum. Both conditions must hold.',
    ],
    [
      'average',
      'The form sends "3". What does "3" * 4 produce?',
      '"3333"',
      '12',
      'Multiplying text repeats it. Convert the quantity to an integer first.',
    ],
    [
      'publish',
      'A guest spends $15. Which rule rejects free delivery?',
      'member and total >= 10',
      'member or total >= 10',
      'The guest meets only the price condition. With and, both must be true.',
    ],
  ],
  [
    [
      'Nine boxes, four per trip. How many trips?',
      'Three',
      'Two',
      'Two trips move eight boxes. The last box needs its own trip.',
    ],
    [
      'growth',
      'Why reject a van capacity of zero?',
      'The loop would never finish',
      'The loop would run just once',
      'No boxes would leave the queue, so the loop condition would stay true.',
    ],
    [
      'cost',
      'Where should the function return the total trips?',
      'After the loop',
      'Inside the first iteration',
      'Returning ends the function immediately, even when more boxes remain.',
    ],
  ],
  [
    [
      'Which collection keeps every play in order?',
      'A list',
      'A set',
      'A list preserves the sequence, including repeated plays.',
    ],
    [
      'shared',
      'Blue, Gold, Blue. How many titles are in the set?',
      'Two',
      'Three',
      'The two plays of Blue become one set entry.',
    ],
    [
      'bill',
      'Which structure maps track IDs to play counts?',
      'A dictionary',
      'A set of IDs',
      'A dictionary associates each unique ID with its own changing count.',
    ],
  ],
  [
    [
      'Which job should be separate from reading the file?',
      'Checking each quantity',
      'Opening the file',
      'Separating validation lets you test messy values without opening a file.',
    ],
    [
      'units',
      'A quoted product name contains a comma. What keeps it together?',
      'A CSV reader',
      'Splitting every comma',
      'A CSV reader understands quoted fields and their internal commas.',
    ],
    [
      'parse',
      'A quantity says "unknown". What should your report do?',
      'Flag the row and explain why',
      'Treat it as a confirmed zero',
      'An invalid value is missing information, not a measured quantity.',
    ],
  ],
  [
    [
      'A book appears in two carts after one purchase. What is likely shared?',
      'The item list',
      'The price of one book',
      'Changing a shared list affects both carts. Each cart needs its own list.',
    ],
    [
      'Counter',
      'Where should you initialize a fresh list for each cart?',
      'In __init__ on self',
      'Once on the class',
      'The initializer runs for each instance. Assigning a new list there keeps carts separate.',
    ],
    [
      'check_abs',
      'Which test would catch a running total that only increases?',
      'Add a book, remove it, then check the total',
      'Inspect a new empty cart',
      'Testing the removal path catches a missing subtraction.',
    ],
  ],
  [
    [
      'Which pair reaches ten first in 4, 7, 3, 6 when scanning left to right?',
      '7 and 3',
      '4 and 6',
      'When 3 arrives, 7 is already stored. The 6 has not arrived yet.',
    ],
    [
      'frequency',
      'What extra resource does a lookup dictionary use?',
      'Memory for stored keys',
      'A sorted copy of every pair',
      'You store seen values to avoid searching the entire prefix repeatedly.',
    ],
    [
      'has_pair',
      'Can one occurrence of 5 make a pair totaling 10?',
      'No, two positions are required',
      'Yes, because 5 + 5 is 10',
      'The same position cannot be used twice. Two separate fives would work.',
    ],
  ],
  [
    [
      'Why can averaging tracking updates distort delivery time?',
      'Slow deliveries may have more updates',
      'Every order has exactly one update',
      'A delivery with many updates gets counted more often than a delivery with few.',
    ],
    [
      'mean',
      'Is a missing delivery duration the same as zero minutes?',
      'No, the duration is unknown',
      'Yes, both mean instant delivery',
      'Zero is an observation. Substituting it for missing data can lower the mean.',
    ],
    [
      'latency',
      'For 10, 12 and 200 minutes, what is the median?',
      '12 minutes',
      '74 minutes',
      'The middle observation is 12. The unusually long delivery pulls the mean up to 74.',
    ],
  ],
  [
    [
      'The model charges $1 each for two posters worth $4 total. What is the squared error?',
      '4',
      '2',
      'The prediction is $2. Its error is negative two, which squares to four.',
    ],
    [
      'step',
      'With weight 1, rate 0.1 and gradient -8, what is the next weight?',
      '1.8',
      '0.2',
      'Subtracting a negative update adds 0.8 to the old weight.',
    ],
    [
      'predict',
      'Which part of the model captures a fixed setup fee?',
      'The bias',
      'The per-poster weight',
      'The bias remains even when the number of posters is zero.',
    ],
  ],
  [
    [
      'Why mask future positions during next-token training?',
      'To prevent access to future tokens',
      'To discard all previous context',
      'The prediction must use the available prefix, not the unseen continuation.',
    ],
    [
      'attend',
      'Which value contributes more with weights 0.2 and 0.8?',
      'The second value',
      'The first value',
      'The second value receives four times the weight of the first.',
    ],
    [
      'decode',
      'What does greedy decoding select?',
      'The highest-scoring token',
      'A random token from the vocabulary',
      'Greedy decoding takes the best current score. That does not guarantee a factual answer.',
    ],
  ],
  [
    [
      'The policy passages contradict each other. What should the assistant do?',
      'Explain the uncertainty',
      'Invent a deadline',
      'The available evidence does not establish a reliable deadline.',
    ],
    [
      'search',
      'What should happen after ranking policy passages?',
      'Check product and date relevance',
      'Assume the first passage is current',
      'Similarity alone cannot establish whether a policy still applies to the jacket.',
    ],
    [
      'recall',
      'Search finds one of two relevant policies. What is recall?',
      '50%',
      '100%',
      'One of two relevant passages was retrieved. Finding at least one is a hit, not full recall.',
    ],
  ],
]

export const episodes = recaps.map((recap, index) => {
  const [opening, ...rest] = scripts[index]
  return {
    ...recap,
    parts: [[recap.id, ...opening], ...rest].map(([id, question, answer, alternative, why]) => {
      const clip = id === recap.id ? recap : items.find((item) => item.id === id)
      return {
        id,
        title: clip.title,
        text: clip.text || narration[id],
        question,
        answer,
        alternative,
        why,
      }
    }),
  }
})
