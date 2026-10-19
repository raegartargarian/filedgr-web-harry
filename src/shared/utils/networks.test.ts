import { describe, expect, it } from "vitest";
import {
  getLedgerNameFromServerName,
  getNetworkById,
  getNetworkExplorerUrlByServerName,
  getNetworkLogoByServerName,
  getSupportedNetworks,
} from "./networks";

describe("networks", () => {
  it("resolves ledger display names from server names", () => {
    expect(getLedgerNameFromServerName("XRPL")).toBe("XRP");
    expect(getLedgerNameFromServerName("POLYGON_ZKEVM")).toBe("Polygon");
    expect(getLedgerNameFromServerName("UNKNOWN")).toBe("");
    expect(getLedgerNameFromServerName(undefined)).toBe("");
  });

  it("resolves explorer URLs and logos from server names", () => {
    expect(getNetworkExplorerUrlByServerName("XRPL")).toBe(
      "https://test.xrplexplorer.com"
    );
    expect(getNetworkExplorerUrlByServerName("ETHEREUM")).toBe(
      "https://etherscan.io"
    );
    expect(getNetworkExplorerUrlByServerName(undefined)).toBe("");
    expect(getNetworkLogoByServerName("ETHEREUM")).toContain("ethereum");
  });

  it("looks networks up by id", () => {
    expect(getNetworkById("polygon")?.serverName).toBe("POLYGON_ZKEVM");
    expect(getNetworkById("solana")).toBeUndefined();
  });

  it("lists all supported (non-testnet) networks", () => {
    expect(getSupportedNetworks().map((n) => n.id)).toEqual([
      "polygon",
      "xrp",
      "ethereum",
    ]);
  });
});
