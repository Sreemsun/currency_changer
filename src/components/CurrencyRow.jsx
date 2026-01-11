export default function CurrencyRow({
  label,
  value,
  currency,
  currencies,
  onAmountChange,
  onCurrencyChange,
  editable = false
}) {
  return (
    <div className="currency-row">
      <span>{label}</span>

      <div className="row-controls">
        <input
          type="number"
          value={value}
          placeholder="0.00"
          disabled={!editable}
          onChange={(e) => onAmountChange?.(e.target.value)}
        />

        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
        >
          {currencies.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
