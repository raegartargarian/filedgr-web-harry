import { describe, expect, it } from "vitest";
import { getClientIdForEnv } from "./envHelper";

describe("getClientIdForEnv", () => {
  it("returns a distinct Web3Auth client id per environment", () => {
    const ids = (["DEVELOPMENT", "TESTNET", "MAINNET"] as const).map(
      getClientIdForEnv
    );

    ids.forEach((id) => expect(id).toMatch(/^B[\w-]{80,}$/));
    expect(new Set(ids).size).toBe(3);
  });

  it("throws when no environment is given", () => {
    expect(() => getClientIdForEnv(undefined)).toThrow(
      "Environment is required"
    );
  });
});
