import os

def save_data(df, file_id, upload_folder):
    cleaned_path = os.path.join(upload_folder, f"{file_id}_cleaned.csv")
    df.to_csv(cleaned_path, index=False)
    output = f"✅ Cleaned data saved to: {cleaned_path}"
    return output, df
