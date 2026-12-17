import { FILEDGR_MODAL_CONFIG } from "@filedgr/web-core/auth";
import { CHAIN_NAMESPACES, WEB3AUTH_NETWORK } from "@web3auth/modal";
import { describe, expect, it } from "vitest";
import { getClientIdForEnv } from "@/shared/utils/envHelper";
import { buildWeb3AuthOptions } from "./web3authOptions";

describe("buildWeb3AuthOptions", () => {
  it("targets Polygon mainnet and the Sapphire mainnet network on MAINNET", () => {
    const options = buildWeb3AuthOptions("MAINNET");

    expect(options.clientId).toBe(getClientIdForEnv("MAINNET"));
    expect(options.web3AuthNetwork).toBe(WEB3AUTH_NETWORK.SAPPHIRE_MAINNET);
    expect(options.defaultChainId).toBe("0x89");
    expect(options.chains).toHaveLength(1);
    expect(options.chains?.[0]).toMatchObject({
      chainNamespace: CHAIN_NAMESPACES.EIP155,
      chainId: "0x89",
      displayName: "Polygon",
    });
  });

  it.each(["TESTNET", "DEVELOPMENT"] as const)(
    "targets Polygon Amoy and the Sapphire devnet network on %s",
    (env) => {
      const options = buildWeb3AuthOptions(env);

      expect(options.clientId).toBe(getClientIdForEnv(env));
      expect(options.web3AuthNetwork).toBe(WEB3AUTH_NETWORK.SAPPHIRE_DEVNET);
      expect(options.defaultChainId).toBe("0x13882");
      expect(options.chains?.[0]).toMatchObject({
        chainId: "0x13882",
        displayName: "Polygon Amoy Testnet",
      });
    }
  );

  it("uses the shared Filedgr sign-in modal", () => {
    expect(buildWeb3AuthOptions("TESTNET").modalConfig).toBe(
      FILEDGR_MODAL_CONFIG
    );
  });

  it("defaults to the environment declared in ledger.json", () => {
    // src/json/ledger.json ships with env TESTNET.
    expect(buildWeb3AuthOptions()).toEqual(buildWeb3AuthOptions("TESTNET"));
  });
});
