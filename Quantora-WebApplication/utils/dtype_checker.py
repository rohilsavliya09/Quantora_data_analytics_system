def check_dtypes(df):
    column_dtype_dict = {col: str(df[col].dtype) for col in df.columns}
    
    # Create a more structured output for frontend parsing
    output_lines = ["Original Data Types:"]
    for col, dtype in column_dtype_dict.items():
        output_lines.append(f"{col}: {dtype}")
    
    output = "\n".join(output_lines)
    return output, df


# Done