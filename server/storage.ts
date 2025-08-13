import { type Badge, type InsertBadge, type ContractInfo, type InsertContractInfo } from "@shared/schema";
import { randomUUID } from "crypto";

// Badge and Contract storage interface
export interface IStorage {
  // Badge methods
  createBadge(badge: InsertBadge): Promise<Badge>;
  getBadges(): Promise<Badge[]>;
  getBadgeByAddress(address: string): Promise<Badge | undefined>;
  
  // Contract info methods
  createContractInfo(contractInfo: InsertContractInfo): Promise<ContractInfo>;
  getContractInfo(): Promise<ContractInfo | undefined>;
  updateTotalSupply(totalSupply: number): Promise<ContractInfo | undefined>;
}

export class MemStorage implements IStorage {
  private badges: Map<string, Badge>;
  private contractInfo: ContractInfo | undefined;

  constructor() {
    this.badges = new Map();
  }

  // Badge methods
  async createBadge(insertBadge: InsertBadge): Promise<Badge> {
    const id = randomUUID();
    const badge: Badge = { 
      ...insertBadge,
      blockNumber: insertBadge.blockNumber || null,
      id, 
      mintedAt: new Date()
    };
    this.badges.set(id, badge);
    return badge;
  }

  async getBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values());
  }

  async getBadgeByAddress(address: string): Promise<Badge | undefined> {
    return Array.from(this.badges.values()).find(
      (badge) => badge.ownerAddress.toLowerCase() === address.toLowerCase()
    );
  }

  // Contract info methods
  async createContractInfo(insertContractInfo: InsertContractInfo): Promise<ContractInfo> {
    const id = randomUUID();
    this.contractInfo = { 
      ...insertContractInfo,
      network: insertContractInfo.network || "base-sepolia",
      totalSupply: insertContractInfo.totalSupply || 0,
      id, 
      deployedAt: new Date()
    };
    return this.contractInfo;
  }

  async getContractInfo(): Promise<ContractInfo | undefined> {
    return this.contractInfo;
  }

  async updateTotalSupply(totalSupply: number): Promise<ContractInfo | undefined> {
    if (this.contractInfo) {
      this.contractInfo.totalSupply = totalSupply;
    }
    return this.contractInfo;
  }
}

export const storage = new MemStorage();
