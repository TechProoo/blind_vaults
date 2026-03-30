import { VercelRequest, VercelResponse } from "@vercel/node";
import { prisma } from "../../_lib/prisma";
import { withCors } from "../../_lib/middleware";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  withCors(req, res);

  if (req.method === "OPTIONS") {
    return;
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { id } = req.query;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Pool ID required" });
    }

    const pool = await prisma.pool.findUnique({
      where: { id },
      include: {
        token0: true,
        token1: true,
      },
    });

    if (!pool) {
      return res.status(404).json({ error: "Pool not found" });
    }

    return res.status(200).json({
      success: true,
      data: pool,
    });
  } catch (error) {
    console.error("Error fetching pool:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
