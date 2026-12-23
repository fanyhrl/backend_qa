import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

router.get("/", async (_req, res) => {
  const [total, byStatus, byPriority] = await Promise.all([
    prisma.testCase.count(),
    prisma.testCase.groupBy({ by: ["status"], _count: true }),
    prisma.testCase.groupBy({ by: ["priority"], _count: true }),
  ]);

  res.json({
    total,
    byStatus: Object.fromEntries(byStatus.map((r) => [r.status, r._count])),
    byPriority: Object.fromEntries(
      byPriority.map((r) => [r.priority, r._count]),
    ),
  });
});

export default router;
