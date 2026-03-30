import { VercelRequest, VercelResponse } from "@vercel/node";
import { prisma } from "../_lib/prisma";
import { generateNonce } from "../_lib/auth";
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
    const { walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: "walletAddress required" });
    }

    const nonce = await generateNonce();

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { walletAddress },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          walletAddress,
          nonce,
        },
      });
    } else {
      // Update nonce
      user = await prisma.user.update({
        where: { walletAddress },
        data: { nonce },
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        nonce,
        message: `Sign this nonce to login: ${nonce}`,
      },
    });
  } catch (error) {
    console.error("Error generating nonce:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
