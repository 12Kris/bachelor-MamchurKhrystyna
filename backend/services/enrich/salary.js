// Parses a free-text salary string into a normalised { display, min, max,
// currency, symbol } shape. Handles UA/RU/EN currency tokens and from/up-to ranges.

const CURRENCY_TOKENS = [
  { re: /\bUSD\b|\$|долар/iu, code: 'USD', symbol: '$' },
  { re: /\bEUR\b|€|евро|євро/iu, code: 'EUR', symbol: '€' },
  { re: /\bGBP\b|£|фунт/iu, code: 'GBP', symbol: '£' },
  { re: /\bUAH\b|₴|грн|гривен/iu, code: 'UAH', symbol: '₴' },
  { re: /\bPLN\b|zł|злот/iu, code: 'PLN', symbol: 'zł' },
  { re: /\bRUB\b|руб/iu, code: 'RUB', symbol: '₽' },
];

function detectCurrency(s) {
  for (const c of CURRENCY_TOKENS) if (c.re.test(s)) return c;
  return null;
}

function parseSalary(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const text = raw.trim();
  if (!text) return null;

  const currency = detectCurrency(text);
  const numeric = text
    .replace(/[ \s](?=\d{3}\b)/g, '')
    .replace(/,(?=\d{3}\b)/g, '');
  const numbers = (numeric.match(/\d+(?:[.,]\d+)?/g) || [])
    .map((n) => parseFloat(n.replace(',', '.')))
    .filter((n) => n > 0);

  if (numbers.length === 0) return null;

  let min = numbers[0];
  let max = numbers.length > 1 ? numbers[1] : numbers[0];
  if (max < min) [min, max] = [max, min];

  const isFrom = /\b(від|от|from)\b/i.test(text) && numbers.length === 1;
  const isUpTo = /\b(до|up to)\b/i.test(text) && numbers.length === 1;
  if (isFrom) max = null;
  if (isUpTo) { max = min; min = null; }

  const symbol = currency?.symbol || '';
  const fmt = (n) => (n >= 1000 ? n.toLocaleString('en-US') : String(n));
  let display;
  if (min != null && max != null && min !== max) display = `${symbol}${fmt(min)}–${symbol ? '' : ''}${fmt(max)}${symbol ? '' : ''}`;
  else if (min != null && max != null) display = `${symbol}${fmt(min)}`;
  else if (min != null) display = `from ${symbol}${fmt(min)}`;
  else if (max != null) display = `up to ${symbol}${fmt(max)}`;
  else display = text;
  if (!symbol && currency?.code) display = `${display} ${currency.code}`;

  return {
    display,
    min: min ?? null,
    max: max ?? null,
    currency: currency?.code || null,
    symbol: currency?.symbol || null,
    raw: text,
  };
}

module.exports = { parseSalary };
