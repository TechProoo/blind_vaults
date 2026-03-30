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
    const tokens = await prisma.token.findMany({
      orderBy: { symbol: "asc" },
    });

    return res.status(200).json({
      success: true,
      data: tokens,
    });
  } catch (error) {
    console.error("Error fetching tokens:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
