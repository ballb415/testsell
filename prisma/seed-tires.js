const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const connectionString = process.env.DATABASE_URL || "postgres://postgres.qyqqzuzoworkectsuwan:Az14012550%23123@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres";
const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding Tire E-Commerce database...');

  // 1. Create or Upgrade Admin User
  const hashedPassword = await bcrypt.hash('admin1234', 10);
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {
      role: 'ADMIN',
      password: hashedPassword,
    },
    create: {
      username: 'admin',
      name: 'ผู้ดูแลระบบ (Admin Master)',
      email: 'admin@tireshop.co.th',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log('Admin user created/updated:', admin.username);

  // 2. Create Categories
  const catSedan = await prisma.category.upsert({
    where: { id: 'cat-sedan' },
    update: { name: 'ยางรถเก๋ง / รถประหยัดน้ำมัน (Sedan & Eco)' },
    create: {
      id: 'cat-sedan',
      name: 'ยางรถเก๋ง / รถประหยัดน้ำมัน (Sedan & Eco)',
      icon: 'car',
      order: 1,
    },
  });

  const catSuv = await prisma.category.upsert({
    where: { id: 'cat-suv' },
    update: { name: 'ยางรถ SUV / CUV / MPV' },
    create: {
      id: 'cat-suv',
      name: 'ยางรถ SUV / CUV / MPV',
      icon: 'truck',
      order: 2,
    },
  });

  const catPickup = await prisma.category.upsert({
    where: { id: 'cat-pickup' },
    update: { name: 'ยางรถกระบะ / รถตู้ (Pickup & Van)' },
    create: {
      id: 'cat-pickup',
      name: 'ยางรถกระบะ / รถตู้ (Pickup & Van)',
      icon: 'truck',
      order: 3,
    },
  });

  const catSport = await prisma.category.upsert({
    where: { id: 'cat-sport' },
    update: { name: 'ยางสปอร์ตสมรรถนะสูง (High Performance)' },
    create: {
      id: 'cat-sport',
      name: 'ยางสปอร์ตสมรรถนะสูง (High Performance)',
      icon: 'zap',
      order: 4,
    },
  });

  // 3. Create Tire Products
  const tireProducts = [
    {
      id: 'tire-michelin-primacy4',
      name: 'Michelin Primacy 4',
      brand: 'Michelin',
      width: 205,
      aspectRatio: 55,
      rimSize: 16,
      speedRating: '91V',
      vehicleType: 'รถเก๋ง',
      dotYear: '2025',
      price: 3890,
      discount: 3490,
      stock: 40,
      isHot: true,
      badge: 'ขายดีอันดับ 1',
      warranty: 'รับประกัน 6 ปี หรือ 50,000 กม.',
      highlights: 'นุ่มเงียบดุจเบาะกำมะหยี่ เบรกสั้นปลอดภัยแม้บนถนนเปียก',
      description: 'ยางรถยนต์ Michelin Primacy 4 ยอดนิยม ให้ความนุ่มเงียบตลอดการใช้งาน แม้ยางใกล้หมดดอก รีดน้ำยอดเยี่ยม เบรกสั้นปลอดภัย',
      image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80',
      categoryId: catSedan.id,
    },
    {
      id: 'tire-bridgestone-turanza-t005a',
      name: 'Bridgestone Turanza T005A',
      brand: 'Bridgestone',
      width: 215,
      aspectRatio: 55,
      rimSize: 17,
      speedRating: '94V',
      vehicleType: 'รถเก๋ง',
      dotYear: '2025',
      price: 4590,
      discount: 4190,
      stock: 28,
      isHot: true,
      badge: 'แนะนำ',
      warranty: 'รับประกัน 5 ปี',
      highlights: 'สุดยอดความนุ่มเงียบ นุ่มสบายระดับพรีเมียม ตอบสนองการขับขี่ดีเยี่ยม',
      description: 'Bridgestone Turanza T005A ยางพรีเมียมที่ตอบโจทย์ความนุ่มเงียบและการทรงตัวดีเยี่ยม เพิ่มความมั่นใจทุกเส้นทาง',
      image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=600&auto=format&fit=crop&q=80',
      categoryId: catSedan.id,
    },
    {
      id: 'tire-michelin-pilot-sport5',
      name: 'Michelin Pilot Sport 5',
      brand: 'Michelin',
      width: 225,
      aspectRatio: 45,
      rimSize: 18,
      speedRating: '95Y',
      vehicleType: 'ยางสปอร์ต',
      dotYear: '2025',
      price: 5990,
      discount: 5490,
      stock: 16,
      isHot: true,
      badge: 'SPORT',
      warranty: 'รับประกัน 6 ปี',
      highlights: 'ยางสปอร์ตสมรรถนะสูง ควบคุมคมกริบ การเกาะถนนเปียกและแห้งระดับท็อป',
      description: 'Michelin Pilot Sport 5 สัมผัสความสนุกในการขับขี่ที่ควบคุมได้แม่นยำ พร้อมดีไซน์แก้มยางกำมะหยี่สุดพรีเมียม',
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&auto=format&fit=crop&q=80',
      categoryId: catSport.id,
    },
    {
      id: 'tire-yokohama-geolandar-at-g015',
      name: 'Yokohama Geolandar A/T G015',
      brand: 'Yokohama',
      width: 265,
      aspectRatio: 65,
      rimSize: 17,
      speedRating: '112H',
      vehicleType: 'SUV/CUV',
      dotYear: '2025',
      price: 5290,
      discount: 4790,
      stock: 24,
      isHot: false,
      badge: 'OFF-ROAD',
      warranty: 'รับประกัน 4 ปี',
      highlights: 'ยาง All-Terrain ทนทาน ลุยได้ทุกสภาพถนน เสียงรบกวนต่ำบนถนนดำ',
      description: 'Yokohama Geolandar A/T G015 ยาง All-Terrain สำหรับรถ SUV และกระบะ 4WD ทนทานต่อการบาดเจ็บ ดอกยางสึกหรอสม่ำเสมอ',
      image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80',
      categoryId: catSuv.id,
    },
    {
      id: 'tire-bridgestone-dueler-h-t-684ii',
      name: 'Bridgestone Dueler H/T 684 II',
      brand: 'Bridgestone',
      width: 265,
      aspectRatio: 60,
      rimSize: 18,
      speedRating: '110H',
      vehicleType: 'SUV/CUV',
      dotYear: '2025',
      price: 5850,
      discount: 5290,
      stock: 20,
      isHot: false,
      badge: 'SUV',
      warranty: 'รับประกัน 5 ปี',
      highlights: 'นุ่มนวล ทรงตัวดีเยี่ยมสำหรับรถ SUV และ PPV ขนาดใหญ่',
      description: 'Bridgestone Dueler H/T 684 II ยางติดรถพรีเมียม SUV มอบความนุ่มนวลและเงียบ ควบคุมรถได้อย่างมั่นใจ',
      image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=600&auto=format&fit=crop&q=80',
      categoryId: catSuv.id,
    },
    {
      id: 'tire-goodyear-assurance-triplemax2',
      name: 'Goodyear Assurance TripleMax 2',
      brand: 'Goodyear',
      width: 195,
      aspectRatio: 65,
      rimSize: 15,
      speedRating: '91V',
      vehicleType: 'รถเก๋ง',
      dotYear: '2025',
      price: 2490,
      discount: 2190,
      stock: 50,
      isHot: true,
      badge: 'คุ้มค่า',
      warranty: 'รับประกัน 5 ปี',
      highlights: 'ระยะเบรกสั้นบนถนนเปียก รีดน้ำไว ประหยัดน้ำมัน คุ้มค่าที่สุด',
      description: 'Goodyear Assurance TripleMax 2 ยางราคาคุ้มค่า ประสิทธิภาพเบรกบนถนนเปียกดีเยี่ยม ให้คุณเดินทางอย่างอุ่นใจ',
      image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80',
      categoryId: catSedan.id,
    },
    {
      id: 'tire-dunlop-grandtrek-pt3',
      name: 'Dunlop Grandtrek PT3',
      brand: 'Dunlop',
      width: 225,
      aspectRatio: 65,
      rimSize: 17,
      speedRating: '102V',
      vehicleType: 'SUV/CUV',
      dotYear: '2025',
      price: 3690,
      discount: 3290,
      stock: 32,
      isHot: false,
      badge: 'SUV SALE',
      warranty: 'รับประกัน 4 ปี',
      highlights: 'ยึดเกาะถนนแห้งและเปียกได้ดี ประหยัดน้ำมัน และอายุการใช้งานยาวนาน',
      description: 'Dunlop Grandtrek PT3 ยางสำหรับรถ SUV ที่เน้นการขับขี่ในเมืองและเดินทางไกล ให้ความนุ่มนวลและประหยัดน้ำมัน',
      image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=600&auto=format&fit=crop&q=80',
      categoryId: catSuv.id,
    },
    {
      id: 'tire-maxxis-i-pro',
      name: 'Maxxis Victra I-PRO',
      brand: 'Maxxis',
      width: 195,
      aspectRatio: 50,
      rimSize: 15,
      speedRating: '82V',
      vehicleType: 'รถเก๋ง',
      dotYear: '2025',
      price: 1890,
      discount: 1650,
      stock: 60,
      isHot: true,
      badge: 'ราคาประหยัด',
      warranty: 'รับประกัน 4 ปี',
      highlights: 'ยางสปอร์ตราคาประหยัด ดอกยางลายสปอร์ตยึดเกาะโค้งดีเยี่ยม',
      description: 'Maxxis Victra I-PRO ยางสปอร์ตราคาสบายกระเป๋า เข้าโค้งมั่นใจ รีดน้ำดี เหมาะสำหรับสายแต่งและใช้งานทั่วไป',
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&auto=format&fit=crop&q=80',
      categoryId: catSedan.id,
    },
  ];

  for (const tire of tireProducts) {
    await prisma.product.upsert({
      where: { id: tire.id },
      update: tire,
      create: tire,
    });
  }

  console.log(`Successfully seeded ${tireProducts.length} tire products!`);
}

main()
  .catch(e => {
    console.error('SEED ERROR:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
