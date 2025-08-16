import type { InsertContactMessage, SelectContactMessage } from "@shared/schema";

export interface IStorage {
  createContactMessage(data: InsertContactMessage): Promise<SelectContactMessage>;
  getContactMessages(): Promise<SelectContactMessage[]>;
}

class MemStorage implements IStorage {
  private messages: SelectContactMessage[] = [];
  private nextId = 1;

  async createContactMessage(data: InsertContactMessage): Promise<SelectContactMessage> {
    const message: SelectContactMessage = {
      id: this.nextId++,
      ...data,
      createdAt: new Date(),
    };
    this.messages.push(message);
    return message;
  }

  async getContactMessages(): Promise<SelectContactMessage[]> {
    return [...this.messages];
  }
}

export const storage: IStorage = new MemStorage();