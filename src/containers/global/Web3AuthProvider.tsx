// src/containers/global/Web3AuthProvider.tsx
//
// The Web3Auth session lifecycle — init, async rehydration on refresh,
// user normalization, login/logout — lives in @filedgr/web-core/auth. This file
// keeps the core provider wiring (the env/chain configuration comes from
// ./web3authOptions via `buildOptions`) and a thin layer that surfaces login/logout
// errors to the UI, as the previous local provider did.
import {
  Web3AuthProvider as CoreWeb3AuthProvider,
  useWeb3Auth as useCoreWeb3Auth,
  type Web3AuthContextType as CoreWeb3AuthContextType,
} from "@filedgr/web-core/auth";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { buildWeb3AuthOptions } from "./web3authOptions";

export interface Web3AuthContextType extends CoreWeb3AuthContextType {
  error: string | null;
}

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : fallback;

// Stable reference: the core provider lists `buildOptions` in its init deps.
const buildOptions = () => buildWeb3AuthOptions();

// The app uses a HashRouter, so the route to come back to is the hash.
const getHashRoute = () => window.location.hash.slice(1) || "/";

const Web3AuthContext = createContext<Web3AuthContextType | null>(null);

export const useWeb3Auth = () => {
  return useContext(Web3AuthContext);
};

// Adds the `error` state the UI shows and keeps login/logout from rejecting,
// matching the behavior of the pre-web-core provider.
const Web3AuthErrorLayer = ({ children }: { children: React.ReactNode }) => {
  const core = useCoreWeb3Auth();
  const [error, setError] = useState<string | null>(null);
  const coreLogin = core?.login;
  const coreLogout = core?.logout;

  const login = useCallback(async () => {
    if (!core?.web3auth || !coreLogin) {
      setError("Web3Auth not initialized yet");
      return;
    }
    try {
      setError(null);
      await coreLogin();
    } catch (err) {
      console.error("Login error:", err);
      setError(getErrorMessage(err, "Failed to login"));
    }
  }, [core?.web3auth, coreLogin]);

  const logout = useCallback(async () => {
    if (!core?.web3auth || !coreLogout) {
      setError("Web3Auth not initialized yet");
      return;
    }
    try {
      setError(null);
      await coreLogout();
    } catch (err) {
      console.error("Logout error:", err);
      setError(getErrorMessage(err, "Failed to logout"));
    }
  }, [core?.web3auth, coreLogout]);

  const value = useMemo<Web3AuthContextType | null>(
    () => (core ? { ...core, login, logout, error } : null),
    [core, login, logout, error]
  );

  return (
    <Web3AuthContext.Provider value={value}>
      {children}
    </Web3AuthContext.Provider>
  );
};

export const Web3AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <CoreWeb3AuthProvider
    buildOptions={buildOptions}
    // Sign-in navigates this tab instead of opening a popup, as in every
    // Filedgr app. <PostLoginRedirect> returns to the route afterwards.
    loginMode="redirect"
    getReturnPath={getHashRoute}
    // The app uses a HashRouter; a reload to the root lands on the home page.
    logoutRedirectUrl="/"
    // Match the previous logout, which cleared all of localStorage.
    preserveOnLogout={[]}
  >
    <Web3AuthErrorLayer>{children}</Web3AuthErrorLayer>
  </CoreWeb3AuthProvider>
);

// Hook to consume the error state
export const useWeb3AuthError = () => {
  const context = useWeb3Auth();
  if (!context) {
    throw new Error("useWeb3AuthError must be used within a Web3AuthProvider");
  }
  return context.error;
};
