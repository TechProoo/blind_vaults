const API_URL = import.meta.env.VITE_API_URL || "";

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_URL}/api${endpoint}`;
  const token = localStorage.getItem("auth_token");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(typeof options.headers === 'object' && options.headers ? options.headers as Record<string, string> : {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `API error: ${response.status}`);
  }

  const data: ApiResponse<T> = await response.json();
  if (!data.success) {
    throw new Error(data.error || "API error");
  }

  return data.data as T;
}

// Auth
export async function getNonce(
  walletAddress: string,
): Promise<{ nonce: string; message: string }> {
  return apiCall("/auth/nonce", {
    method: "POST",
    body: JSON.stringify({ walletAddress }),
  });
}

export async function verifySignature(
  walletAddress: string,
  signature: string,
  nonce: string,
): Promise<{ token: string; userId: string }> {
  return apiCall("/auth/verify", {
    method: "POST",
    body: JSON.stringify({ walletAddress, signature, nonce }),
  });
}

// Tokens
export async function fetchTokens(): Promise<
  Array<{
    id: string;
    symbol: string;
    name: string;
    address: string;
    decimals: number;
    price: number;
  }>
> {
  return apiCall("/tokens");
}

// Pools
export async function fetchPools(): Promise<
  Array<{
    id: string;
    token0Id: string;
    token1Id: string;
    token0: any;
    token1: any;
    reserve0: number;
    reserve1: number;
    tvl: number;
    volume24h: number;
    apr: number;
    encrypted: boolean;
  }>
> {
  return apiCall("/pools");
}

export async function fetchPoolDetails(poolId: string): Promise<{
  id: string;
  token0: any;
  token1: any;
  reserve0: number;
  reserve1: number;
  tvl: number;
  volume24h: number;
  apr: number;
}> {
  return apiCall(`/pools/${poolId}`);
}

// Stats
export async function fetchStats(): Promise<{
  totalTVL: number;
  volume24h: number;
  poolCount: number;
  swapCount: number;
  avgAPR: number;
}> {
  return apiCall("/stats");
}

// Swaps
export async function fetchUserSwaps(walletAddress: string): Promise<
  Array<{
    id: string;
    fromToken: { symbol: string };
    toToken: { symbol: string };
    fromAmount: number;
    toAmount: number;
    status: string;
    createdAt: string;
  }>
> {
  return apiCall(`/swaps?walletAddress=${walletAddress}`);
}

export async function createSwap(
  fromTokenId: string,
  toTokenId: string,
  fromAmount: number,
  toAmount: number,
): Promise<{ id: string; status: string }> {
  return apiCall("/swaps", {
    method: "POST",
    body: JSON.stringify({
      fromTokenId,
      toTokenId,
      fromAmount,
      toAmount,
    }),
  });
}

// Positions
export async function fetchUserPositions(): Promise<
  Array<{
    id: string;
    pool: {
      token0: { symbol: string };
      token1: { symbol: string };
    };
    shareAmount: number;
    shareValue: number;
  }>
> {
  return apiCall("/positions");
}
