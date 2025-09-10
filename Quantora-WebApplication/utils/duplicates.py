def remove_duplicates(df, filepath):
    start = df.shape[0]
    duplicates = df[df.duplicated()]
    df = df.drop_duplicates()
    removed = start - df.shape[0]
    output = f"Number of removed Duplicates: {removed}\n"
    output += f"Duplicate Rows:\n{duplicates.to_string()}"
    
    # Only save if filepath is provided
    if filepath:
        df.to_csv(filepath, index=False)
    
    return output, df
