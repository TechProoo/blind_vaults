import React, { createContext, useCallback, useEffect, useState } from "react";
import { getNonce, verifySignature } from "../lib/api";

export interface AuthContextType {
  isAuthenticated: boolean;
  walletAddress: string | null;
  isLoading: boolean;
  error: string | null;
  login: (
    walletAddress: string,
    signMessage: (msg: string) => Promise<string>,
  ) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if already logged in on mount
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const savedAddress = localStorage.getItem("wallet_address");
    if (token && savedAddress) {
      setIsAuthenticated(true);
      setWalletAddress(savedAddress);
    }
  }, []);

  const login = useCallback(
    async (address: string, signMessage: (msg: string) => Promise<string>) => {
      setIsLoading(true);
      setError(null);

      try {
        // Get nonce
        const { nonce, message } = await getNonce(address);

        // Sign nonce
        const signature = await signMessage(message);

        // Verify signature
        const { token } = await verifySignature(address, signature, nonce);

        // Store token and address
        localStorage.setItem("auth_token", token);
        localStorage.setItem("wallet_address", address);

        setIsAuthenticated(true);
        setWalletAddress(address);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Login failed";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("wallet_address");
    setIsAuthenticated(false);
    setWalletAddress(null);
    setError(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        walletAddress,
        isLoading,
        error,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
