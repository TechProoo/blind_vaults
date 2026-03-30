import { VercelRequest, VercelResponse } from "@vercel/node";
import { prisma } from "../_lib/prisma";
import { signJWT, recoverAddress } from "../_lib/auth";
import { withCors } from "../_lib/middleware";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  withCors(req, res);

  if (req.method === "OPTIONS") {
    return;
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { walletAddress, signature, nonce } = req.body;

    if (!walletAddress || !signature || !nonce) {
      return res.status(400).json({
        error: "walletAddress, signature, and nonce required",
      });
    }

    // Verify user and nonce exist
    const user = await prisma.user.findUnique({
      where: { walletAddress },
    });

    if (!user || user.nonce !== nonce) {
      return res.status(401).json({
        error: "Invalid nonce or wallet",
      });
    }

    // In production: verify signature with ethers.js
    // For demo: we'll just verify nonce matches
    const recoveredAddress = recoverAddress(nonce, signature);
    if (recoveredAddress.toLowerCase() !== walletAddress.toLowerCase()) {
      // In dev mode, allow it anyway for testing
      if (process.env.NODE_ENV !== "development") {
        return res.status(401).json({
          error: "Signature verification failed",
        });
      }
    }

    // Generate JWT
    const token = await signJWT(walletAddress);

    // Update nonce to prevent replay
    await prisma.user.update({
      where: { walletAddress },
      data: { nonce: "" },
    });

    return res.status(200).json({
      success: true,
      data: {
        token,
        walletAddress,
        userId: user.id,
      },
    });
  } catch (error) {
    console.error("Error verifying signature:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
