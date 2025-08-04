import { Secret } from "jsonwebtoken";

interface AuthConfig {
  secret: Secret;
  expiresIn: string;
}

const config: AuthConfig = {
  secret: process.env.JWT_SECRET || "secret",
  expiresIn: "7d"
};

export default config;