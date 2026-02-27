import requests
import pandas as pd
from config import COUNTRIES, LATEST_YEAR

BASE_URL = "https://api.worldbank.org/v2/country/{}/indicator/{}"

INDICATORS = {
    "GDP": "NY.GDP.MKTP.CD",
    "Population": "SP.POP.TOTL"
}

def fetch_indicator(country_code, indicator):
    url = BASE_URL.format(country_code, indicator)
    params = {
        "format": "json",
        "per_page": 100
    }

    response = requests.get(url, params=params)
    data = response.json()

    for entry in data[1]:
        if entry["date"] == str(LATEST_YEAR) and entry["value"] is not None:
            return entry["value"]

    return None

rows = []

for country, code in COUNTRIES.items():
    row = {"Country": country}

    for name, indicator in INDICATORS.items():
        row[name] = fetch_indicator(code, indicator)

    rows.append(row)

df = pd.DataFrame(rows)
df.to_csv("output/gdp_population.csv", index=False)

print("GDP and population data saved.")
