import Decimal from "decimal.js";

// All peso math goes through here. Never use plain JS numbers for money.

export const MIN_AMOUNT = new Decimal("0.01");
export const MAX_AMOUNT = new Decimal("999999999.99");

export type MoneyInput = Decimal | string | number;

export function toMoney(value: MoneyInput): Decimal {
  return new Decimal(value).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}

export function isValidAmount(value: MoneyInput): boolean {
  const amount = new Decimal(value);
  return amount.gte(MIN_AMOUNT) && amount.lte(MAX_AMOUNT) && amount.decimalPlaces() <= 2;
}

export function sum(values: MoneyInput[]): Decimal {
  return values.reduce<Decimal>((total, v) => total.plus(v), new Decimal(0));
}

/** Default line item amount: quantity x unit cost (R7.2). */
export function lineAmount(quantity: MoneyInput, unitCost: MoneyInput): Decimal {
  return toMoney(new Decimal(quantity).times(unitCost));
}

/** "₱1,234.56" */
export function formatPeso(value: MoneyInput): string {
  const amount = toMoney(value);
  const [whole, cents] = amount.abs().toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${amount.isNegative() ? "-" : ""}₱${grouped}.${cents}`;
}
