import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";

const router = Router();

const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;
const STATUSES = ["UNTESTED", "PASSED", "FAILED", "BLOCKED"] as const;

const createSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).default(""),
  priority: z.enum(PRIORITIES).default("MEDIUM"),
  status: z.enum(STATUSES).default("UNTESTED"),
});

const updateSchema = createSchema.partial();

router.get("/", async (req, res) => {
  const { status, priority, q } = req.query;
  const items = await prisma.testCase.findMany({
    where: {
      ...(typeof status === "string" && status ? { status } : {}),
      ...(typeof priority === "string" && priority ? { priority } : {}),
      ...(typeof q === "string" && q
        ? {
            OR: [
              { title: { contains: q } },
              { description: { contains: q } },
            ],
          }
        : {}),
    },
    orderBy: { updatedAt: "desc" },
  });
  res.json(items);
});

router.post("/", async (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const created = await prisma.testCase.create({ data: parsed.data });
  res.status(201).json(created);
});

router.patch("/:id", async (req, res) => {
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  try {
    const updated = await prisma.testCase.update({
      where: { id: req.params.id },
      data: parsed.data,
    });
    res.json(updated);
  } catch {
    res.status(404).json({ error: "Test case not found" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await prisma.testCase.delete({ where: { id: req.params.id } });
    res.status(204).end();
  } catch {
    res.status(404).json({ error: "Test case not found" });
  }
});

export default router;
