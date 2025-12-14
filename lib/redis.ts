import "dotenv/config"
import IORedis from "ioredis"

if (!process.env.UPSTASH_REDIS_URL) {
  throw new Error("❌ UPSTASH_REDIS_URL is missing")
}

export const redis = new IORedis(process.env.UPSTASH_REDIS_URL, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
  family: 4, // force IPv4 (Windows + Upstash fix)
})
