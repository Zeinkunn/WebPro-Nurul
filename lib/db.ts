import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'shop.db');
const db = new Database(dbPath);

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'customer'
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    category TEXT,
    price TEXT,
    originalPrice TEXT,
    rating REAL,
    reviews INTEGER,
    downloads TEXT,
    image TEXT,
    badge TEXT,
    description TEXT,
    features TEXT, -- JSON string
    includes TEXT -- JSON string
  );

  CREATE TABLE IF NOT EXISTS carts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    status TEXT DEFAULT 'active', -- active, ordered
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cartId INTEGER,
    productId INTEGER,
    quantity INTEGER DEFAULT 1,
    selected BOOLEAN DEFAULT 1,
    FOREIGN KEY(cartId) REFERENCES carts(id),
    FOREIGN KEY(productId) REFERENCES products(id)
  );
`);

// Seed Admin
const adminCheck = db.prepare("SELECT * FROM users WHERE email = ?").get('admin@store.com');
if (!adminCheck) {
  db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)").run('Admin', 'admin@store.com', 'admin123', 'admin');
}

// Seed Products
const productCheck = db.prepare("SELECT count(*) as count FROM products").get() as { count: number };
if (productCheck.count === 0) {
  const products = [
    {
      title: "Daily Planner Bundle",
      category: "Digital Planner",
      price: "Rp 89.000",
      originalPrice: "Rp 150.000",
      rating: 4.9,
      reviews: 234,
      downloads: "1.2K",
      image: "https://images.unsplash.com/photo-1717996563514-e3519f9ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcGxhbm5lciUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NjUxMjE4NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      badge: "Best Seller",
      description: "Daily Planner Bundle lengkap dengan berbagai template untuk mengatur hari Anda dengan lebih produktif. Dilengkapi dengan tracker habit, to-do list, dan journal harian.",
      features: JSON.stringify([
        "100+ template planner aesthetic",
        "Format PDF & PNG yang dapat diedit",
        "Desain minimalis dan modern",
        "Cocok untuk GoodNotes & Notability"
      ]),
      includes: JSON.stringify([
        "Daily, Weekly, Monthly Planner",
        "Habit Tracker & Goal Setting",
        "Note Pages & Doodle Space",
        "Bonus 50 Sticker Digital"
      ])
    },
    {
      title: "Kids Learning Worksheet Pack",
      category: "Worksheet",
      price: "Rp 49.000",
      originalPrice: "Rp 99.000",
      rating: 4.8,
      reviews: 189,
      downloads: "890",
      image: "https://images.unsplash.com/photo-1622131815526-eaae1e615381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3RlYm9vayUyMGFlc3RoZXRpYyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjUxMjE4NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      badge: "New",
      description: "Worksheet edukatif untuk anak usia 3-7 tahun dengan desain colorful dan menarik. Membantu perkembangan kognitif dan motorik anak dengan cara yang menyenangkan.",
      features: JSON.stringify([
        "50+ worksheet edukatif",
        "Materi belajar komprehensif",
        "Desain colorful & kid-friendly",
        "Siap print & langsung pakai"
      ]),
      includes: JSON.stringify([
        "Worksheet angka & huruf",
        "Lembar mewarnai & tracing",
        "Matching & sorting games",
        "Panduan untuk orang tua"
      ])
    },
    {
      title: "Interactive Story Ebook",
      category: "Ebook Anak",
      price: "Rp 59.000",
      originalPrice: "Rp 120.000",
      rating: 5.0,
      reviews: 156,
      downloads: "750",
      image: "https://images.unsplash.com/photo-1705660800046-2113f479369a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGNvbG9yZnVsJTIwYm9va3N8ZW58MXx8fHwxNzY1MTIxODU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      badge: "Popular",
      description: "Ebook interaktif dengan cerita-cerita penuh pelajaran moral untuk anak. Dilengkapi dengan ilustrasi menarik dan aktivitas interaktif di setiap halaman.",
      features: JSON.stringify([
        "10 cerita interaktif lengkap",
        "Ilustrasi full color berkualitas tinggi",
        "Audio narasi untuk setiap cerita",
        "Puzzle & quiz di setiap bab"
      ]),
      includes: JSON.stringify([
        "10 cerita bergambar (PDF)",
        "Audio narasi (MP3)",
        "Activity sheets printable",
        "Parent's guide & tips"
      ])
    },
    {
      title: "Aesthetic Stationery Kit",
      category: "Digital Planner",
      price: "Rp 79.000",
      originalPrice: "Rp 140.000",
      rating: 4.9,
      reviews: 312,
      downloads: "1.5K",
      image: "https://images.unsplash.com/photo-1764818958942-f104ba6f8358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjBzdGF0aW9uZXJ5JTIwZmxhdCUyMGxheXxlbnwxfHx8fDE3NjUxMjE4NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      badge: "Trending",
      description: "Koleksi stationery digital aesthetic dengan warna pastel yang soft. Sempurna untuk digital note-taking, journaling, dan scrapbooking.",
      features: JSON.stringify([
        "200+ stiker & element aesthetic",
        "Warna pastel yang soft & calming",
        "Format PNG transparent background",
        "Compatible dengan iPad & tablet"
      ]),
      includes: JSON.stringify([
        "Digital stickers pack",
        "Washi tape & borders",
        "Cute icons & doodles",
        "Planner dividers & tabs"
      ])
    }
  ];

  const insert = db.prepare(`
        INSERT INTO products (title, category, price, originalPrice, rating, reviews, downloads, image, badge, description, features, includes)
        VALUES (@title, @category, @price, @originalPrice, @rating, @reviews, @downloads, @image, @badge, @description, @features, @includes)
    `);

  const insertMany = db.transaction((products) => {
    for (const product of products) insert.run(product);
  });

  insertMany(products);
}

export default db;
