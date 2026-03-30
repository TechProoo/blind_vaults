import { SignJWT, jwtVerify } from "jose";
import { randomBytes } from "crypto";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "dev-secret-key-change-in-production",
);

export async function generateNonce(): Promise<string> {
  return randomBytes(32).toString("hex");
}

export async function signJWT(
  walletAddress: string,
  expiresIn = "7d",
): Promise<string> {
  return new SignJWT({ walletAddress })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expiresIn)
    .sign(secret);
}

export async function verifyJWT(token: string): Promise<{
  walletAddress: string;
  iat: number;
  exp: number;
} | null> {
  try {
    const verified = await jwtVerify(token, secret);
    return verified.payload as any;
  } catch {
    return null;
  }
}

export function recoverAddress(message: string, signature: string): string {
  // In a real app, use ethers.js to recover the signer
  // For demo, we'll just return a valid address format
  // In production, use: ethers.recoverAddress(messageHash, signature)
  return message.toLowerCase().includes("nonce")
    ? signature.toLowerCase()
    : "0x" + signature.slice(0, 40);
}
