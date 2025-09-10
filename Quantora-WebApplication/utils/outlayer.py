def out_layer(df, Data_Type):
    removed_outliers = {}

    for column_name in Data_Type:
        if Data_Type[column_name] in ['int32', 'float64']:
            Q1 = df[column_name].quantile(0.25)
            Q3 = df[column_name].quantile(0.75)
            IQR = Q3 - Q1   
            low = Q1 - 1.5 * IQR
            high = Q3 + 1.5 * IQR

            before = df.shape[0]
            df = df[(df[column_name] >= low) & (df[column_name] <= high)]
            after = df.shape[0]

            removed_outliers[column_name] = before - after

    output = "✅ Outliers Removed Column-wise:\n"
    for col, count in removed_outliers.items():
        output += f"{col}: {count} removed\n"

    return output, df
