import { VercelRequest, VercelResponse } from "@vercel/node";
import { prisma } from "./_lib/prisma";
import { verifyJWT } from "./_lib/auth";
import { withCors } from "./_lib/middleware";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  withCors(req, res);

  if (req.method === "OPTIONS") {
    return;
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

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

    const user = await prisma.user.findUnique({
      where: { walletAddress: payload.walletAddress },
      include: {
        positions: {
          include: {
            pool: {
              include: {
                token0: true,
                token1: true,
              },
            },
          },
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
      data: user.positions,
    });
  } catch (error) {
    console.error("Error fetching positions:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
