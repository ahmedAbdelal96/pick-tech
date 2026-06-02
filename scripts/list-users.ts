import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;

async function main() {
  if (!uri) {
    throw new Error("Please set MONGODB_URI in your .env file");
  }
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db();
    const users = db.collection("users");
    const allUsers = await users.find({}).toArray();
    console.log("All users in DB:", allUsers);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
