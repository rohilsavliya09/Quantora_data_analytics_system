# from sklearn.model_selection import train_test_split
# from sklearn.linear_model import LinearRegression
# from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
# from sklearn.preprocessing import StandardScaler
# import pandas as pd
# import numpy as np

# def auto_regression(df, target_column):
    
#     results = {
#         "r2_score": None,
#         "mse": None,
#         "rmse": None,
#         "mae": None,
#         "intercept": None,
#         "coefficients": None,
#         "error": None
#     }

#     # Validate input
#     if not isinstance(target_column, str):
#         results["error"] = "Target column must be a string"
#         return results
        
#     if target_column not in df.columns:
#         results["error"] = f"Target column '{target_column}' not found in DataFrame"
#         return results

#     try:
#         # Prepare data
#         Y = df[[target_column]]
#         X = df.drop(columns=[target_column])
#         X = pd.get_dummies(X, drop_first=True)
        
        
#         # Train-test split
#         X_train, X_test, y_train, y_test = train_test_split(
#             X, Y, test_size=0.3, random_state=42
#         )

#         # Model training
#         model = LinearRegression()
#         model.fit(X_train, y_train)

#         # Predictions
#         y_pred = model.predict(X_test)

#       # Calculate metrics
#         results["r2_score"] = float(r2_score(y_test, y_pred))
#         results["mse"] = float(mean_squared_error(y_test, y_pred))
#         results["rmse"] = float(np.sqrt(mean_squared_error(y_test, y_pred)))
#         results["mae"] = float(mean_absolute_error(y_test, y_pred))

#         # Intercept
#         if np.ndim(model.intercept_) == 0:
#             results["intercept"] = float(model.intercept_)
#         else:
#             results["intercept"] = model.intercept_.tolist()[:5]

#         # Coefficients
#         results["coefficients"] = model.coef_.tolist()[:5]


#     except Exception as e:
#         results["error"] = str(e)
        
#     return results


from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
import pandas as pd
import numpy as np

def auto_regression(df, target_column):
    results = {
        "R²-Score": None,
        "Mean Square Error": None,
        "Root Mean Squared Error": None,
        "Mean Absolute Error": None,
        "Intercept": None,
        "Coefficients": None,
        "Error": None
    }

    # Validate input
    if not isinstance(target_column, str):
        results["error"] = "Target column must be a string"
        return results
        
    if target_column not in df.columns:
        results["error"] = f"Target column '{target_column}' not found in DataFrame"
        return results

    try:
        # Prepare data
        Y = df[[target_column]]
        X = df.drop(columns=[target_column])
        X = pd.get_dummies(X, drop_first=True)
        
        # Train-test split
        X_train, X_test, y_train, y_test = train_test_split(
            X, Y, test_size=0.3, random_state=42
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

        # Intercept (top 5 values max)
        if np.ndim(model.intercept_) == 0:
            results["Intercept"] = float(model.intercept_)
        else:
            results["Intercept"] = model.intercept_.ravel().tolist()[:1]

        # Coefficients (top 5 values max)
        results["Coefficients"] = model.coef_.ravel().tolist()[:1]

    except Exception as e:
        results["Error"] = str(e)

    return results
