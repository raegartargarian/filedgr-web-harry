// src/shared/components/Header.tsx
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWeb3Auth } from "@/containers/global/Web3AuthProvider";
import { Facebook, Instagram, LogOut, Menu, Wallet } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { appRoutes } from "../constants/routes";
import { useWalletAddress } from "../hooks/useWalletAddr";

// Utility function to shorten wallet address
const shortenAddress = (address: string): string => {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const Header = () => {
  const { isLoading, isAuthenticated, login, logout, error } =
    useWeb3Auth() || {};
  const walletAddress = useWalletAddress();

  // Updated menu items for movie website
  const menuItems = [{ name: "HOME", path: appRoutes.dashboard.path }];

  const handleLogin = async () => {
    if (login) {
      try {
        await login();
      } catch (error) {
        console.error("Login failed:", error);
      }
    }
  };

  const handleLogout = async () => {
    if (logout) {
      try {
        await logout();
      } catch (error) {
        console.error("Logout failed:", error);
      }
    }
  };

  return (
    <header className="header-main">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <div className="logo-text">
            FOLLOWING <span className="logo-harry">Harry</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `header-nav-item ${isActive ? "header-nav-item-active" : ""}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Auth Section & Social Media Icons */}
        <div className="header-right">
          {/* Authentication Section */}
          <div className="header-auth">
            {isLoading ? (
              <div className="auth-loading">
                <div className="loading-spinner"></div>
              </div>
            ) : isAuthenticated && walletAddress ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="wallet-trigger">
                  <div className="wallet-display">
                    <Wallet className="w-4 h-4" />
                    <span className="wallet-address">
                      {shortenAddress(walletAddress)}
                    </span>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="wallet-menu-content">
                  <DropdownMenuLabel className="wallet-menu-label">
                    Wallet
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="wallet-address-full">
                    <span className="address-full">{walletAddress}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="logout-item"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={handleLogin}
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? "Connecting..." : "Connect Wallet"}
              </Button>
            )}

            {error && (
              <div className="auth-error">
                <span className="error-text">{error}</span>
              </div>
            )}
          </div>

          {/* Social Media Icons */}
          <div className="header-social">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="social-icon" aria-label="TikTok">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="header-mobile">
          <DropdownMenu>
            <DropdownMenuTrigger className="mobile-menu-trigger">
              <Menu size={24} />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mobile-menu-content">
              <DropdownMenuLabel className="mobile-menu-label">
                Menu
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="mobile-menu-separator" />

              {/* Mobile Navigation Items */}
              {menuItems.map((item) => (
                <DropdownMenuItem key={item.name} className="mobile-menu-item">
                  <Link to={item.path} className="mobile-menu-link">
                    {item.name}
                  </Link>
                </DropdownMenuItem>
              ))}

              <DropdownMenuSeparator className="mobile-menu-separator" />

              {/* Mobile Auth Section */}
              {isAuthenticated && walletAddress ? (
                <>
                  <DropdownMenuItem className="mobile-wallet-item">
                    <div className="mobile-wallet-display">
                      <Wallet className="w-4 h-4" />
                      <span>{shortenAddress(walletAddress)}</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="mobile-logout-item"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem
                  onClick={handleLogin}
                  className="mobile-login-item"
                  disabled={isLoading}
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  {isLoading ? "Connecting..." : "Connect Wallet"}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
