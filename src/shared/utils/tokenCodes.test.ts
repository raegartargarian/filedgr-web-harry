import { describe, expect, it } from "vitest";
import { getTokenCodes } from "./tokenCodes";

describe("getTokenCodes", () => {
  it("maps the ledger.json streams to lowercased field names and codes", () => {
    expect(getTokenCodes()).toEqual([{ name: "video", value: "FLDGR_pepaya" }]);
  });
});
