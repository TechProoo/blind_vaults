import { VercelRequest, VercelResponse } from "@vercel/node";
import { verifyJWT } from "./auth";

export interface AuthenticatedRequest extends VercelRequest {
  user?: {
    walletAddress: string;
    userId: string;
  };
}

export async function withAuth(
  req: AuthenticatedRequest,
  res: VercelResponse,
  handler: (req: AuthenticatedRequest, res: VercelResponse) => Promise<void>,
): Promise<void> {
  const token =
    req.cookies?.auth || req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized: No token provided" });
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return res.status(401).json({ error: "Unauthorized: Invalid token" });
  }

  // In a real app, fetch the user from DB
  req.user = {
    walletAddress: payload.walletAddress,
    userId: payload.walletAddress, // Simplified for demo
  };

  return handler(req, res);
}

export function withCors(
  req: VercelRequest,
  res: VercelResponse,
): VercelResponse {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    res.status(200).end();
  }

  return res;
}
