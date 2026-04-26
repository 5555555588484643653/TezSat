// TezSat - SQLite Database (sql.js арқылы браузерде жұмыс істейді)

let db = null;

export async function initDB() {
  if (db) return db;

  // sql-wasm.js скриптін жүктеу
  await new Promise((resolve, reject) => {
    if (window.initSqlJs) { resolve(); return; }
    const script = document.createElement('script');
    script.src = '/sql-wasm.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

  const SQL = await window.initSqlJs({ locateFile: () => '/sql-wasm.wasm' });

  // Сақталған база бар ма тексеру
  const saved = localStorage.getItem('tezsat_db');
  if (saved) {
    const buf = Uint8Array.from(atob(saved), c => c.charCodeAt(0));
    db = new SQL.Database(buf);
  } else {
    db = new SQL.Database();
    _createTables();
    _seedUsers();
  }

  return db;
}

// Өзгерістерді сақтау
export function saveDB() {
  if (!db) return;
  const data = db.export();
  localStorage.setItem('tezsat_db', btoa(String.fromCharCode(...data)));
}

// Кестелер жасау
function _createTables() {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      name      TEXT NOT NULL,
      email     TEXT UNIQUE NOT NULL,
      password  TEXT NOT NULL,
      phone     TEXT DEFAULT '',
      birth     TEXT DEFAULT '',
      role      TEXT DEFAULT 'user',
      date      TEXT DEFAULT (date('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      price       INTEGER NOT NULL,
      category    TEXT NOT NULL,
      image       TEXT DEFAULT '',
      desc        TEXT DEFAULT '',
      is_custom   INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS orders (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT,
      user_name  TEXT,
      total      INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

// Admin аккаунтын жасау
function _seedUsers() {
  db.run(
    `INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
    ['Admin', 'admin@shop.kz', 'admin123', 'admin']
  );
  saveDB();
}

// Нәтижені объект массивіне айналдыру
function toObjects(result) {
  if (!result || !result[0]) return [];
  return result[0].values.map(row => {
    const obj = {};
    result[0].columns.forEach((col, i) => { obj[col] = row[i]; });
    return obj;
  });
}

// ========== USERS ==========

export function dbGetUsers() {
  return toObjects(db.exec('SELECT * FROM users ORDER BY id DESC'));
}

export function dbGetUserByEmail(email) {
  const r = db.exec('SELECT * FROM users WHERE email = ?', [email]);
  const list = toObjects(r);
  return list[0] || null;
}

export function dbCreateUser({ name, email, password, phone = '', birth = '', role = 'user' }) {
  try {
    db.run(
      'INSERT INTO users (name, email, password, phone, birth, role) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, password, phone, birth, role]
    );
    saveDB();
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

// ========== PRODUCTS (custom) ==========

export function dbGetCustomProducts() {
  return toObjects(db.exec('SELECT * FROM products WHERE is_custom = 1'));
}

export function dbAddProduct({ name, price, category, image = '', desc = '' }) {
  db.run(
    'INSERT INTO products (name, price, category, image, desc, is_custom) VALUES (?, ?, ?, ?, ?, 1)',
    [name, parseInt(price), category, image, desc]
  );
  saveDB();
  const r = db.exec('SELECT last_insert_rowid() as id');
  const newId = r[0].values[0][0];
  return { id: newId, name, price: parseInt(price), category, image, desc };
}

export function dbDeleteProduct(id) {
  db.run('DELETE FROM products WHERE id = ? AND is_custom = 1', [id]);
  saveDB();
}

// ========== ORDERS ==========

export function dbGetOrders() {
  return toObjects(db.exec('SELECT * FROM orders ORDER BY id DESC'));
}

export function dbCreateOrder({ userEmail, userName, total }) {
  db.run(
    'INSERT INTO orders (user_email, user_name, total) VALUES (?, ?, ?)',
    [userEmail || '', userName || 'Қонақ', total]
  );
  saveDB();
}

// ========== STATS ==========

export function dbGetStats() {
  const users = db.exec('SELECT COUNT(*) FROM users WHERE role != "admin"')[0].values[0][0];
  const orders = db.exec('SELECT COUNT(*) FROM orders')[0].values[0][0];
  const revenue = db.exec('SELECT COALESCE(SUM(total), 0) FROM orders')[0].values[0][0];
  return { users, orders, revenue };
}
