const templates = {
  greeting: `greeting = "Hello, Ada!"
print(greeting)`,
  epochs: `epochs = ...    # integer
rate = ...      # float
training = ...  # boolean`,
  full_batches: `samples = 137
batch_size = 16
full_batches = ...
leftovers = ...`,
  label: `model = " bert "
# Clean model before formatting the label.
label = ...`,
  average: `first = "42.5"
second = "8"
average = ...`,
  publish: `score = ...
blocked = ...
publish = ...`,
  Counter: `class Counter:
    def __init__(self, start):
        self.value = ...

    def tick(self):
        # Update self.value, then return it.
        ...`,
  Job: `from dataclasses import dataclass

@dataclass
class Job:
    name: str
    retries: int = ...`,
  batches: `def batches(xs, size):
    # Yield one slice at a time.
    ...`,
  twice: `def twice(fn):
    def wrapper(*args, **kwargs):
        # Call fn and double its result.
        ...
    return wrapper`,
  check_abs: `def check_abs(fn):
    inputs = (-3, 0, 2)
    # Compare fn with abs for each input.
    ...`,
  units: `def units(text):
    import csv
    from io import StringIO
    rows = csv.DictReader(StringIO(text))
    # Each row has "name" and "units" fields.
    ...`,
  names: `def names(payload):
    import json
    data = json.loads(payload)
    # Read "results", then each record's "name".
    ...`,
}

export function lessonStarter(id, prefix) {
  if (Object.hasOwn(templates, id)) return templates[id]
  if (!prefix) throw new Error(`Missing lesson starter for ${id}`)
  return `${prefix}    # Write your code here\n    ...`
}
