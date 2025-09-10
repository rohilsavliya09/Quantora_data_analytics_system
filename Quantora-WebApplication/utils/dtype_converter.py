from collections import Counter
from dateutil.parser import parse
import pandas as pd

def is_date(val):
    try:
        val_str = str(val).strip()
        if len(val_str) < 6:
            return False
        parse(val_str, fuzzy=False, dayfirst=True)
        return True
    except:
        return False

def detect_value_type(val):
    val_str = str(val).strip().replace(",", "")
    if val_str == "" or val_str.lower() in ["nan", "none", "null"]:
        return "null"
    try:
        f = float(val_str)
        if f.is_integer():
            return "int32"
        return "float64"
    except:
        pass
    if is_date(val_str):
        return "datetime64"
    if val_str.lower() in ["true", "false", "1", "0", "yes", "no"]:
        return "bool"
    return "str"

def convert_dtypes(df, filepath):
    type_dict = {}
    for col in df.columns:
        collect = [detect_value_type(val) for val in df[col]]
        count = Counter(collect)
        max_type, _ = count.most_common(1)[0]
        if 'float64' in count and count['float64'] > 0 and max_type == 'int32':
            max_type = 'float64'
        type_dict[col] = max_type

    output = f"Detected Data Types:\n{type_dict}\n\n"
    Data_Type = type_dict

    for col in df.columns:
        if type_dict[col] == "int32":
            df[col] = pd.to_numeric(df[col], errors='coerce').ffill().bfill().fillna(0).astype('Int32')
        elif type_dict[col] == "float64":
            df[col] = pd.to_numeric(df[col], errors='coerce').ffill().bfill().fillna(0.0).astype('float')
        elif type_dict[col] == "str":
            df[col] = df[col].astype(str).replace(['nan', 'NaN', 'None'], '').ffill().bfill().fillna('')
        elif type_dict[col] == "datetime64":
            df[col] = pd.to_datetime(df[col].astype(str).str.replace(',', '', regex=False),
                                     errors='coerce', dayfirst=True).ffill().bfill().fillna(pd.Timestamp("2000-01-01"))

    # Only save if filepath is provided
    if filepath:
        df.to_csv(filepath, index=False)
    
    output += "✅ Data types converted successfully."
    return output, df, Data_Type

