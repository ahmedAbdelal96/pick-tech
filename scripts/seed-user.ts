import { MongoClient } from "mongodb";
import "dotenv/config";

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
    // يمكنك تغيير بيانات المستخدم هنا
    const user = {
      email: "admin@picktech.com",
      password: "admin123", // للتجربة فقط، يفضل التشفير في الإنتاج
      name: "Admin User",
      role: "ADMIN",
      image: "/admin-avatar.png",
    };
    const existing = await users.findOne({ email: user.email });
    if (existing) {
      console.log("User already exists");
    } else {
      await users.insertOne(user);
      console.log("User created successfully");
    }
  } finally {
    await client.close();
  }
}

main().catch(console.error);
