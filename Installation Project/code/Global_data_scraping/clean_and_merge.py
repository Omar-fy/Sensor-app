import pandas as pd

gdp_pop = pd.read_csv("output/gdp_population.csv")
emissions = pd.read_csv("output/emissions.csv")

df = pd.merge(gdp_pop, emissions, on="Country", how="inner")

def clean_number(value):
    if isinstance(value, str):
        return float(value.replace(",", ""))
    return value

numeric_columns = [
    "GDP",
    "Population",
    "CO2_Emissions_Mt",
    "CO2_per_Capita"
]

for col in numeric_columns:
    df[col] = df[col].apply(clean_number)

df.to_csv("output/merged_country_data.csv", index=False)

print("Merged dataset created.")
