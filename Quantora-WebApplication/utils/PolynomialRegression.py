from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
import pandas as pd
import numpy as np

def auto_poly_regression(df, target_column, degree=2):
    results = {
        "R²-Score": None,
        "Mean Square Error": None,
        "Root Mean Squared Error": None,
        "Mean Absolute Error": None,
        "Error": None
    }

    # Validate input
    if not isinstance(target_column, str):
        results["Error"] = "Target column must be a string"
        return results

    if target_column not in df.columns:
        results["Error"] = f"Target column '{target_column}' not found in DataFrame"
        return results

    try:
        # Prepare data
        Y = df[[target_column]]
        X = df.drop(columns=[target_column])
        X = pd.get_dummies(X, drop_first=True)

        # Polynomial transformation
        poly = PolynomialFeatures(degree=degree, include_bias=False)
        X_poly = poly.fit_transform(X)

        # Train-test split
        X_train, X_test, y_train, y_test = train_test_split(
            X_poly, Y, test_size=0.3, random_state=42
        )

        # Model training
        model = LinearRegression()
        model.fit(X_train, y_train)

        # Predictions
        y_pred = model.predict(X_test)

        # Calculate metrics
        results["R²-Score"] = float(r2_score(y_test, y_pred))
        results["Mean Square Error"] = float(mean_squared_error(y_test, y_pred))
        results["Root Mean Squared Error"] = float(np.sqrt(mean_squared_error(y_test, y_pred)))
        results["Mean Absolute Error"] = float(mean_absolute_error(y_test, y_pred))

    except Exception as e:
        results["Error"] = str(e)

    return results
