import requests
import pandas as pd
from bs4 import BeautifulSoup

URL = "https://ourworldindata.org/co2-and-greenhouse-gas-emissions"

response = requests.get(URL)
soup = BeautifulSoup(response.text, "lxml")

tables = soup.find_all("table")

data = []

TARGET_COUNTRIES = [
    "China",
    "United States",
    "India",
    "Russia",
    "Japan",
    "Germany",
    "United Kingdom"
]

for table in tables:
    if "CO₂ emissions" in table.text:
        rows = table.find_all("tr")

        for row in rows[1:]:
            cells = [c.text.strip() for c in row.find_all("td")]
            if not cells:
                continue

            country = cells[0]
            if country in TARGET_COUNTRIES:
                data.append({
                    "Country": country,
                    "CO2_Emissions_Mt": cells[1],
                    "CO2_per_Capita": cells[2]
                })

df = pd.DataFrame(data)
df.to_csv("output/emissions.csv", index=False)

print("Emissions data scraped and saved.")
