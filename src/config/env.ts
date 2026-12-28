import dotenv from "dotenv";

dotenv.config();

const env = {
  PORT: Number(process.env.PORT) || 8000,
  MONGO_URI: process.env.MONGO_URI || "",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:3000",
  AUTH_JWKS_URL:
    process.env.AUTH_JWKS_URL || "http://localhost:3000/api/auth/jwks",
  AUTH_ISSUER: process.env.AUTH_ISSUER || "http://localhost:3000",
  AUTH_AUDIENCE: process.env.AUTH_AUDIENCE || "http://localhost:3000",
};

export default env;