import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { openViewVaultExplorer, viewTXInExplorer } from "./viewVaultInExplorer";

// src/json/ledger.json points at an XRPL vault.
const XRPL_EXPLORER = "https://test.xrplexplorer.com";

describe("viewVaultInExplorer", () => {
  const open = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("window", { open });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    open.mockReset();
  });

  it("opens the vault NFT on the ledger explorer in a new tab", () => {
    openViewVaultExplorer();

    expect(open).toHaveBeenCalledWith(
      expect.stringMatching(new RegExp(`^${XRPL_EXPLORER}/nft/\\d+$`)),
      "_blank"
    );
  });

  it("opens a transaction on the ledger explorer in a new tab", () => {
    viewTXInExplorer("ABC123");

    expect(open).toHaveBeenCalledWith(`${XRPL_EXPLORER}/tx/ABC123`, "_blank");
  });
});
