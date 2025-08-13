import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const badges = pgTable("badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tokenId: integer("token_id").notNull(),
  ownerAddress: text("owner_address").notNull(),
  tokenURI: text("token_uri").notNull(),
  transactionHash: text("transaction_hash").notNull(),
  blockNumber: integer("block_number"),
  mintedAt: timestamp("minted_at").defaultNow().notNull(),
});

export const contractInfo = pgTable("contract_info", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contractAddress: text("contract_address").notNull(),
  network: text("network").notNull().default("base-sepolia"),
  totalSupply: integer("total_supply").default(0),
  deployedAt: timestamp("deployed_at").defaultNow().notNull(),
});

export const insertBadgeSchema = createInsertSchema(badges).pick({
  tokenId: true,
  ownerAddress: true,
  tokenURI: true,
  transactionHash: true,
  blockNumber: true,
});

export const insertContractInfoSchema = createInsertSchema(contractInfo).pick({
  contractAddress: true,
  network: true,
  totalSupply: true,
});

export type InsertBadge = z.infer<typeof insertBadgeSchema>;
export type Badge = typeof badges.$inferSelect;
export type InsertContractInfo = z.infer<typeof insertContractInfoSchema>;
export type ContractInfo = typeof contractInfo.$inferSelect;
