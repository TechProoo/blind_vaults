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
    const pools = await prisma.pool.findMany();
    const swaps = await prisma.swap.findMany();

    const totalTVL = pools.reduce((sum, pool) => sum + pool.tvl, 0);
    const volume24h = pools.reduce((sum, pool) => sum + pool.volume24h, 0);
    const poolCount = pools.length;
    const swapCount = swaps.length;

    return res.status(200).json({
      success: true,
      data: {
        totalTVL,
        volume24h,
        poolCount,
        swapCount,
        avgAPR:
          pools.length > 0
            ? (
                pools.reduce((sum, pool) => sum + pool.apr, 0) / pools.length
              ).toFixed(2)
            : 0,
      },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
