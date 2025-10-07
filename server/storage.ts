import { db } from "./db";
import { users, bookings, advertisers, type User, type InsertUser, type Booking, type InsertBooking, type Advertiser, type InsertAdvertiser } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createBooking(booking: InsertBooking): Promise<Booking>;
  getAllBookings(): Promise<Booking[]>;
  
  createAdvertiser(advertiser: InsertAdvertiser): Promise<Advertiser>;
  getAllAdvertisers(): Promise<Advertiser[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const [booking] = await db.insert(bookings).values(insertBooking).returning();
    return booking;
  }

  async getAllBookings(): Promise<Booking[]> {
    return await db.select().from(bookings).orderBy(bookings.createdAt);
  }

  async createAdvertiser(insertAdvertiser: InsertAdvertiser): Promise<Advertiser> {
    const [advertiser] = await db.insert(advertisers).values(insertAdvertiser).returning();
    return advertiser;
  }

  async getAllAdvertisers(): Promise<Advertiser[]> {
    return await db.select().from(advertisers).orderBy(advertisers.createdAt);
  }
}

export const storage = new DatabaseStorage();
