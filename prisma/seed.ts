import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seed() {
  // Clear existing data
  await prisma.lpPosition.deleteMany();
  await prisma.swap.deleteMany();
  await prisma.pool.deleteMany();
  await prisma.token.deleteMany();
  await prisma.user.deleteMany();

  // Create tokens
  const ETH = await prisma.token.create({
    data: {
      symbol: "ETH",
      name: "Ethereum",
      address: "0x0000000000000000000000000000000000000001",
      decimals: 18,
      price: 3500,
    },
  });

  const USDC = await prisma.token.create({
    data: {
      symbol: "USDC",
      name: "USD Coin",
      address: "0x0000000000000000000000000000000000000002",
      decimals: 6,
      price: 1,
    },
  });

  const DAI = await prisma.token.create({
    data: {
      symbol: "DAI",
      name: "Dai Stablecoin",
      address: "0x0000000000000000000000000000000000000003",
      decimals: 18,
      price: 1,
    },
  });

  const USDT = await prisma.token.create({
    data: {
      symbol: "USDT",
      name: "Tether USD",
      address: "0x0000000000000000000000000000000000000004",
      decimals: 6,
      price: 1,
    },
  });

  const WBTC = await prisma.token.create({
    data: {
      symbol: "WBTC",
      name: "Wrapped Bitcoin",
      address: "0x0000000000000000000000000000000000000005",
      decimals: 8,
      price: 95000,
    },
  });

  // Create pools
  const ethUsdc = await prisma.pool.create({
    data: {
      token0Id: ETH.id,
      token1Id: USDC.id,
      reserve0: 500,
      reserve1: 1750000,
      tvl: 4250000,
      volume24h: 125000,
      apr: 12.5,
      encrypted: true,
    },
  });

  const daiUsdt = await prisma.pool.create({
    data: {
      token0Id: DAI.id,
      token1Id: USDT.id,
      reserve0: 2000000,
      reserve1: 2000000,
      tvl: 4000000,
      volume24h: 580000,
      apr: 8.2,
      encrypted: true,
    },
  });

  const ethWbtc = await prisma.pool.create({
    data: {
      token0Id: ETH.id,
      token1Id: WBTC.id,
      reserve0: 250,
      reserve1: 8.5,
      tvl: 2100000,
      volume24h: 95000,
      apr: 15.3,
      encrypted: true,
    },
  });

  const usdcDai = await prisma.pool.create({
    data: {
      token0Id: USDC.id,
      token1Id: DAI.id,
      reserve0: 1500000,
      reserve1: 1500000,
      tvl: 3000000,
      volume24h: 450000,
      apr: 5.8,
      encrypted: false,
    },
  });

  // Create demo user
  const demoUser = await prisma.user.create({
    data: {
      walletAddress: "0x742d35Cc6634C0532925a3b844Bc0e7595f0bEb",
      nonce: Math.random().toString(36).substring(2, 15),
    },
  });

  // Create LP positions for demo user
  await prisma.lpPosition.create({
    data: {
      userId: demoUser.id,
      poolId: ethUsdc.id,
      shareAmount: 50,
      shareValue: 175500,
    },
  });

  await prisma.lpPosition.create({
    data: {
      userId: demoUser.id,
      poolId: daiUsdt.id,
      shareAmount: 100,
      shareValue: 400000,
    },
  });

  await prisma.lpPosition.create({
    data: {
      userId: demoUser.id,
      poolId: ethWbtc.id,
      shareAmount: 25,
      shareValue: 262500,
    },
  });

  // Create sample swaps
  await prisma.swap.create({
    data: {
      userId: demoUser.id,
      fromTokenId: ETH.id,
      toTokenId: USDC.id,
      fromAmount: 1.5,
      toAmount: 5250,
      rate: 3500,
      slippage: 0.5,
      privacyFee: 0.001,
      status: "SETTLED",
      txHash:
        "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
  });

  await prisma.swap.create({
    data: {
      userId: demoUser.id,
      fromTokenId: USDC.id,
      toTokenId: DAI.id,
      fromAmount: 1000,
      toAmount: 1010,
      rate: 1,
      slippage: 0.1,
      privacyFee: 0.001,
      status: "SETTLED",
      txHash:
        "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    },
  });

  console.log("✅ Database seeded successfully");
  console.log(`📊 Created 5 tokens, 4 pools, 1 user, 3 LP positions, 2 swaps`);
}

seed()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
