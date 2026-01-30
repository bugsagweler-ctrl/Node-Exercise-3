import express from 'express';
import mysql from 'mysql2/promise';

const app = express();
app.use(express.json());

const pool = mysql.createPool({
  user: 'root',
  host: 'localhost',
  database: 'shopleft',
  password: '#MySQL071108'
});

// DB functions
const getProductsDb = async () => {
  let [data] = await pool.query('SELECT * FROM products');
  return data;
};

const postProductsDb = async (product_code, product_name, product_price, product_quantity) => {
  await pool.query(
    'INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)',
    [product_code, product_name, product_price, product_quantity]
  );
};

const deleteProductsDb = async (product_code) => {
  await pool.query('DELETE FROM products WHERE product_code = ?', [product_code]);
};

const updateProductsDb = async (product_code, product_name, product_price, product_quantity) => {
  await pool.query(
    'UPDATE products SET product_name = ?, product_price = ?, product_quantity = ? WHERE product_code = ?',
    [product_name, product_price, product_quantity, product_code]
  );
};

const getUsersDb = async () => {
  let [data] = await pool.query('SELECT * FROM users');
  return data;
};

const postUsersDb = async (id, email, first_name, last_name, password) => {
  await pool.query(
    'INSERT INTO users (id, email, first_name, last_name, password) VALUES (?, ?, ?, ?, ?)',
    [id, email, first_name, last_name, password]
  );
};

const deleteUsersDb = async (id) => {
  await pool.query('DELETE FROM users WHERE id = ?', [id]);
};

const updateUsersDb = async (id, email, first_name, last_name, password) => {
  await pool.query(
    'UPDATE users SET email = ?, first_name = ?, last_name = ?, password = ? WHERE id = ?',
    [email, first_name, last_name, password, id]
  );
};

// Routes
app.get('/products', async (req, res) => {
  res.json({ products: await getProductsDb() });
});

app.post('/products', async (req, res) => {
  const { product_code, product_name, product_price, product_quantity } = req.body;
  await postProductsDb(product_code, product_name, product_price, product_quantity);
  res.json({ products: await getProductsDb() });
});

app.patch('/products', async (req, res) => {
  const { product_code, product_name, product_price, product_quantity } = req.body;
  await updateProductsDb(product_code, product_name, product_price, product_quantity);
  res.json({ message: 'Product updated' });
});

app.delete('/products', async (req, res) => {
  const { product_code } = req.body;
  await deleteProductsDb(product_code);
  res.json({ message: 'Product deleted' });
});

app.get('/users', async (req, res) => {
  res.json({ users: await getUsersDb() });
});

app.post('/users', async (req, res) => {
  const { id, email, first_name, last_name, password } = req.body;
  await postUsersDb(id, email, first_name, last_name, password);
  res.json({ users: await getUsersDb() });
});

app.patch('/users', async (req, res) => {
  const { id, email, first_name, last_name, password } = req.body;
  await updateUsersDb(id, email, first_name, last_name, password);
  res.json({ message: 'User updated' });
});

app.delete('/users', async (req, res) => {
  const { id } = req.body;
  await deleteUsersDb(id);
  res.json({ message: 'User deleted' });
});

app.listen(5050, () => {
  console.log('http://localhost:5050');
});