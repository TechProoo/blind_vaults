import { VercelRequest, VercelResponse } from "@vercel/node";
import { prisma } from "./_lib/prisma";
import { verifyJWT } from "./_lib/auth";
import { withCors } from "./_lib/middleware";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  withCors(req, res);

  if (req.method === "OPTIONS") {
    return;
  }

  // For GET: fetch user's swaps (no auth required for demo)
  if (req.method === "GET") {
    try {
      const { walletAddress } = req.query;

      if (!walletAddress || typeof walletAddress !== "string") {
        return res.status(400).json({ error: "walletAddress required" });
      }

      const user = await prisma.user.findUnique({
        where: { walletAddress },
        include: {
          swaps: {
            include: {
              fromToken: true,
              toToken: true,
            },
            orderBy: { createdAt: "desc" },
          },
        },
      });

      if (!user) {
        return res.status(200).json({
          success: true,
          data: [],
        });
      }

      return res.status(200).json({
        success: true,
        data: user.swaps,
      });
    } catch (error) {
      console.error("Error fetching swaps:", error);
      return res.status(500).json({
        error: "Internal server error",
      });
    }
  }

  // For POST: create new swap (requires auth)
  if (req.method === "POST") {
    try {
      const token =
        req.cookies?.auth || req.headers.authorization?.replace("Bearer ", "");

      if (!token) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const payload = await verifyJWT(token);
      if (!payload) {
        return res.status(401).json({ error: "Invalid token" });
      }

      const { fromTokenId, toTokenId, fromAmount, toAmount } = req.body;

      if (!fromTokenId || !toTokenId || !fromAmount || !toAmount) {
        return res.status(400).json({
          error: "Missing required fields",
        });
      }

      const user = await prisma.user.findUnique({
        where: { walletAddress: payload.walletAddress },
      });

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const swap = await prisma.swap.create({
        data: {
          userId: user.id,
          fromTokenId,
          toTokenId,
          fromAmount,
          toAmount,
          rate: toAmount / fromAmount,
          status: "PENDING",
        },
        include: {
          fromToken: true,
          toToken: true,
        },
      });

      return res.status(201).json({
        success: true,
        data: swap,
      });
    } catch (error) {
      console.error("Error creating swap:", error);
      return res.status(500).json({
        error: "Internal server error",
      });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
