const { Client } = require('pg');

const connectionString = process.env.DATABASE_URL || "postgres://postgres.qyqqzuzoworkectsuwan:Az14012550%23123@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres";

async function applySchema() {
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log("Connected to Supabase PostgreSQL!");

    // 1. Add tire columns to Product if they don't exist
    await client.query(`
      ALTER TABLE "Product" 
      ADD COLUMN IF NOT EXISTS "brand" TEXT DEFAULT 'Michelin',
      ADD COLUMN IF NOT EXISTS "width" INTEGER DEFAULT 205,
      ADD COLUMN IF NOT EXISTS "aspectRatio" INTEGER DEFAULT 55,
      ADD COLUMN IF NOT EXISTS "rimSize" INTEGER DEFAULT 16,
      ADD COLUMN IF NOT EXISTS "speedRating" TEXT DEFAULT '91V',
      ADD COLUMN IF NOT EXISTS "vehicleType" TEXT DEFAULT 'รถเก๋ง',
      ADD COLUMN IF NOT EXISTS "dotYear" TEXT DEFAULT '2025',
      ADD COLUMN IF NOT EXISTS "stock" INTEGER DEFAULT 20,
      ADD COLUMN IF NOT EXISTS "warranty" TEXT DEFAULT 'รับประกันคุณภาพ 4 ปี',
      ADD COLUMN IF NOT EXISTS "highlights" TEXT DEFAULT 'นุ่มเงียบ ยึดเกาะถนนดีเยี่ยม';
    `);

    // 2. Add delivery columns to Order if they don't exist
    await client.query(`
      ALTER TABLE "Order" 
      ADD COLUMN IF NOT EXISTS "customerName" TEXT,
      ADD COLUMN IF NOT EXISTS "phone" TEXT,
      ADD COLUMN IF NOT EXISTS "address" TEXT,
      ADD COLUMN IF NOT EXISTS "slipImage" TEXT,
      ADD COLUMN IF NOT EXISTS "trackingNumber" TEXT;
    `);

    console.log("Database columns updated successfully!");
  } catch (err) {
    console.error("Schema alteration error:", err);
  } finally {
    await client.end();
  }
}

applySchema();
