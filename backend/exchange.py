
from forex_python.converter import CurrencyRates

def get_forex_rates():
    c = CurrencyRates()

    base_currency = 'USD'
    target_currency = 'EUR'
    exchange_rate = c.get_rate(base_currency, target_currency)

    print(f"Exchange rate ({base_currency} to {target_currency}): {exchange_rate}")

get_forex_rates()
