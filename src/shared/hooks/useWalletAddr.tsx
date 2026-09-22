// Moved to @filedgr/web-core/auth — re-exported here for back-compat. The core
// hook reads the Web3Auth context supplied by the app's provider and returns
// the address EIP-55 checksummed.
export { useWalletAddress } from "@filedgr/web-core/auth";
