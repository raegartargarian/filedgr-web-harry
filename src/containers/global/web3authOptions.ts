// Web3Auth SDK options for this template, resolved from the environment
// declared in `src/json/ledger.json`. Consumed by the @filedgr/web-core/auth
// provider through its `buildOptions` prop.
import JSONFile from "@/json/ledger.json";
import { getClientIdForEnv } from "@/shared/utils/envHelper";
import { FILEDGR_MODAL_CONFIG } from "@filedgr/web-core/auth";
import {
  CHAIN_NAMESPACES,
  WEB3AUTH_NETWORK,
  type Web3AuthOptions,
} from "@web3auth/modal";
import { ENV_TYPE, GlobalState } from "./types";

// Web3Auth v11 sends this logo to its server when an email code is requested,
// and the server rejects anything that is not a public https URL. A local dev
// server (http://localhost) therefore uses the copy on the Filedgr web app.
// (`window` is checked because the unit tests load this module in Node.)
const LOGO_URL = `${
  typeof window !== "undefined" && window.location.protocol === "https:"
    ? window.location.origin
    : "https://app.filedgr.network"
}/filedgr-owl.png`;

const twinData = JSONFile as GlobalState["data"];

/** Web3Auth SDK options for the environment declared in `ledger.json`. */
export const buildWeb3AuthOptions = (
  env: ENV_TYPE | undefined = twinData?.env
): Web3AuthOptions => {
  const isMainnet = env === "MAINNET";
  const chainConfig = {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: isMainnet
      ? "0x89" // hex of 137, mainnet
      : "0x13882", // hex of 80002, polygon amoy testnet
    rpcTarget: isMainnet
      ? "https://patient-attentive-moon.matic.quiknode.pro/e421f30bfdbed3036e4168567a9b21afabd9d77b/"
      : "https://withered-hidden-meme.matic-amoy.quiknode.pro/2573d0529c060b351ab3e634c4a1d5c1b1640081/",
    displayName: isMainnet ? "Polygon" : "Polygon Amoy Testnet",
    blockExplorerUrl: "https://amoy.polygonscan.com/",
    ticker: "POL",
    tickerName: "Polygon Ecosystem Token",
    logo: "https://cryptologos.cc/logos/polygon-matic-logo.png",
  };

  return {
    clientId: getClientIdForEnv(env),
    web3AuthNetwork: isMainnet
      ? WEB3AUTH_NETWORK.SAPPHIRE_MAINNET
      : WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
    chains: [chainConfig],
    defaultChainId: chainConfig.chainId,
    uiConfig: {
      // Without these the modal shows the old owl set in the Web3Auth dashboard.
      logoLight: LOGO_URL,
      logoDark: LOGO_URL,
      theme: {
        primary: "#1B9A85",
        onPrimary: "#FFFFFF",
      },
    },
    // Google + Email, shared with the other Filedgr apps.
    modalConfig: FILEDGR_MODAL_CONFIG,
  };
};
