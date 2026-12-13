import { describe, expect, it } from "vitest";
import { formatPeso, isValidAmount, lineAmount, sum, toMoney } from "@/lib/money";

describe("money", () => {
  it("adds without floating point drift", () => {
    expect(sum(["0.10", "0.20"]).toFixed(2)).toBe("0.30");
  });

  it("computes line amounts from quantity x unit cost", () => {
    // 9.072 kg whole chicken @ 165.00 (ITE Day liquidation)
    expect(lineAmount("9.072", "165").toFixed(2)).toBe("1496.88");
  });

  it("rounds half up to centavos", () => {
    expect(toMoney("1.005").toFixed(2)).toBe("1.01");
  });

  it("accepts only 0.01 to 999,999,999.99 with at most 2 decimals", () => {
    expect(isValidAmount("0.01")).toBe(true);
    expect(isValidAmount("999999999.99")).toBe(true);
    expect(isValidAmount("0")).toBe(false);
    expect(isValidAmount("-5")).toBe(false);
    expect(isValidAmount("1000000000")).toBe(false);
    expect(isValidAmount("10.005")).toBe(false);
  });

  it("formats pesos", () => {
    expect(formatPeso("47256.05")).toBe("₱47,256.05");
    expect(formatPeso("-1363.33")).toBe("-₱1,363.33");
    expect(formatPeso(0)).toBe("₱0.00");
  });
});
