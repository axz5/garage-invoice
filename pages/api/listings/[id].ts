import type { NextApiRequest, NextApiResponse } from "next";
import inventory from "../../../lib/inventory.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (typeof id !== "string") {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const item = (inventory as Record<string, { title: string; description: string; price: number }>)[id];

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  res.status(200).json({ id, ...item });
}
