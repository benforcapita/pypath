"""PyPath capstone: train a classifier for handwritten digits.

Run with Python 3.11+ after installing scikit-learn in a virtual environment.
The 8 x 8 images ship with scikit-learn. No network or API key is needed.
"""

import numpy as np
from sklearn.datasets import load_digits
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def show_digit(pixels):
    """Translate brightness values 0..16 into a text picture."""
    palette = " .:-=+*#%@"
    for row in pixels.reshape(8, 8):
        print("".join(palette[int(v * (len(palette) - 1) / 16)] * 2 for v in row))


def main():
    # One row per image, one column per pixel. Inspect a training sample
    # before fitting: the 64 features are intensities, not the digit labels.
    x, y = load_digits(return_X_y=True)
    train_x, test_x, train_y, test_y = train_test_split(
        x, y, test_size=0.2, random_state=42, stratify=y
    )
    print("Train and test shapes:", train_x.shape, test_x.shape)
    show_digit(train_x[0])
    print("First training label:", train_y[0])

    # A baseline that ignores all pixels shows the value of learning.
    baseline = DummyClassifier(strategy="most_frequent").fit(train_x, train_y)

    # GridSearchCV makes three training/validation splits inside train_x.
    # Keeping scaling in the pipeline fits it afresh on each training fold.
    # Larger alpha penalizes large weights more. Older releases use C=1/alpha.
    # Choose the strength without looking at the held-out test images.
    pipeline = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1500))
    grid = {"logisticregression__alpha": [100, 10, 1, 0.1]}
    if "logisticregression__alpha" not in pipeline.get_params():
        grid = {"logisticregression__C": [0.01, 0.1, 1, 10]}
    search = GridSearchCV(pipeline, grid, cv=3)
    search.fit(train_x, train_y)
    print("Best validation settings:", search.best_params_)
    print(f"Mean validation accuracy: {search.best_score_:.1%}")

    # Only now evaluate on the untouched test set. Matrix rows are true
    # classes. Columns are predictions. Off-diagonal counts are errors.
    predicted = search.predict(test_x)
    print(f"Baseline accuracy: {baseline.score(test_x, test_y):.1%}")
    print(f"Test accuracy: {accuracy_score(test_y, predicted):.1%}")
    print(classification_report(test_y, predicted, zero_division=0))
    print(confusion_matrix(test_y, predicted))

    mistakes = np.flatnonzero(predicted != test_y)
    if mistakes.size:
        i = mistakes[0]
        show_digit(test_x[i])
        probabilities = search.predict_proba(test_x[i : i + 1])[0]
        print("Actual:", test_y[i], "Predicted:", predicted[i])
        for j in probabilities.argsort()[::-1][:3]:
            print(f"Digit {search.classes_[j]}: {probabilities[j]:.1%}")

    # Extension: create your own 8 x 8 digit on a 0..16 scale, flatten it
    # to shape (1, 64), and call search.predict. How does centering matter?


if __name__ == "__main__":
    main()
