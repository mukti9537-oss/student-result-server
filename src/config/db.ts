import dns from "dns";
import mongoose from "mongoose";
import env from "./env";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  if (!env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in .env");
  }
  await mongoose.connect(env.MONGO_URI);
  console.log("✅ MongoDB connected");
};

export default connectDB;