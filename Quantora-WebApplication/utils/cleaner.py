def clean_data(df, filepath):
    def clean_cell(value):
        if value is None or str(value).strip().lower() in ['nan', 'null', 'none', '']:
            return ''
        value = str(value).strip()
        value = value.replace('"', '').replace("'", "").replace(",", "")
        return ' '.join(value.split())

    for col in df.columns:
        for idx in df.index:
            df.at[idx, col] = clean_cell(df.at[idx, col])

    # Only save if filepath is provided
    if filepath:
        df.to_csv(filepath, index=False)
    
    return "✅ All values cleaned and saved.", df
