import { describe, expect, it } from "vitest";
import { globalActions, globalReducer } from "./slice";

const initial = globalReducer(undefined, { type: "@@INIT" });

describe("global slice", () => {
  it("starts with no data and both modals closed", () => {
    expect(initial).toEqual({
      data: null,
      movieData: null,
      isAuthModalOpen: false,
      isPurchaseModalOpen: false,
      attachmentInfo: null,
    });
  });

  it("toggles the auth and purchase modals", () => {
    let state = globalReducer(initial, globalActions.setIsAuthModalOpen(true));
    state = globalReducer(state, globalActions.setIsPurchaseModalOpen(true));
    expect(state.isAuthModalOpen).toBe(true);
    expect(state.isPurchaseModalOpen).toBe(true);

    state = globalReducer(state, globalActions.setIsPurchaseModalOpen(false));
    expect(state.isPurchaseModalOpen).toBe(false);
  });

  it("stores the attachment info used by the transaction link", () => {
    const state = globalReducer(
      initial,
      globalActions.setAttachmentInfo({ id: "a1", tx_hash: "0xabc" })
    );
    expect(state.attachmentInfo?.tx_hash).toBe("0xabc");
  });
});
