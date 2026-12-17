import { MongoClient } from 'mongodb';

let cachedClient = globalThis.__v5MongoClient || null;
let cachedDb = globalThis.__v5MongoDb || null;

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (cachedDb && cachedClient) {
    return cachedDb;
  }

  const client = new MongoClient(uri);
  await client.connect();

  const dbName = process.env.MONGODB_DB || 'v5tech';
  const db = client.db(dbName);

  globalThis.__v5MongoClient = client;
  globalThis.__v5MongoDb = db;
  cachedClient = client;
  cachedDb = db;

  return db;
}

