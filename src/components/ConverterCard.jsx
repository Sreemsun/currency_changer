import { useEffect, useState } from "react";
import CurrencyRow from "./CurrencyRow";
import ConvertButton from "./ConvertButton";

export default function ConverterCard() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState("");
  const [currencies, setCurrencies] = useState([]);

  // Fetch all currencies on load
  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => res.json())
      .then((data) => {
        setCurrencies(Object.keys(data.rates));
      });
  }, []);

  const convertCurrency = async () => {
    if (!amount) return;

    const res = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${from}`
    );
    const data = await res.json();

    const rate = data.rates[to];
    setResult((amount * rate).toFixed(2));
  };

  return (
    <div className="converter-card">
      <h1>Currency Changer</h1>
      <p>Convert currencies instantly</p>

      <CurrencyRow
        label="From"
        value={amount}
        currency={from}
        currencies={currencies}
        onAmountChange={setAmount}
        onCurrencyChange={setFrom}
        editable
      />

      <CurrencyRow
        label="To"
        value={result}
        currency={to}
        currencies={currencies}
        onCurrencyChange={setTo}
      />

      <ConvertButton onClick={convertCurrency} />
    </div>
  );
}
