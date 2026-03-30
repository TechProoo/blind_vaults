import { VercelRequest, VercelResponse } from "@vercel/node";
import { prisma } from "./_lib/prisma";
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
    const pools = await prisma.pool.findMany({
      include: {
        token0: true,
        token1: true,
      },
      orderBy: { tvl: "desc" },
    });

    return res.status(200).json({
      success: true,
      data: pools,
    });
  } catch (error) {
    console.error("Error fetching pools:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
