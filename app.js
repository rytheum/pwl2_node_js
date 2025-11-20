//const express= require('express')
import fetch from "node-fetch";
import express, { application } from "express";
import ejs from "ejs";

import path from "path";
import { fileURLToPath } from "url";
//const path = require('path');
import bodyParser from 'body-parser';
import methodOverride from "method-override";
import bcrypt from 'bcrypt';

const app = express();
const PORT = 3000;

//Tentukan__FILENAME dan __DIRNAME secara manual
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Set folder 'public' untuk file statis (CSS, JS, images)
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

//Set EJS untuk view
app.set("views", path.join(__dirname, "views"));
app.engine("html", ejs.renderFile);
app.set("view engine", "html");

//Route ke halaman utama
app.get("/", (req, res) => {
  res.render("index");
});

//Route untuk mendapatkan data dari Laravel API
app.get("/users", async (req, res) => {
  try {
    const response = await fetch("http://localhost:8000/api/users");
    const users = await response.json();
    res.render("user", { users: users });
  } catch (error) {
    console.error("error fetching users:", error);
    res.status(500).send("Error fetching users");
  }
});

//form Tambah Pengguna
app.get('/users/create', (req, res) => {
  res.render('user_create');
});

//Tampilkan Detail Pengguna
app.get('/users/:id', async (req, res) => {
  try {
    const response = await fetch(`http://localhost:8000/api/users/${req.params.id}`);
    const user = await response.json();
    res.render('user_show', { user: user });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).send('Error fetching user');
  }
});

//Tambah Pengguna
app.post('/users', async (req, res) => {
  try {
    const response = await fetch('http://localhost:8000/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },

      // Password dikirim mentah, Laravel yang hash
      body: JSON.stringify({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
      })
    });

    res.redirect('/users');

  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).send('Error creating user');
  }
});


//Form Edit Pengguna
app.get('/users/:id/edit', async (req, res) => {
  try {
    const response = await fetch(`http://localhost:8000/api/users/${req.params.id}`);

    const user = await response.json();
    res.render('user_update', { user: user });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).send('Error fetching user');
  }
});

//Edit Pengguna
app.put('/users/:id', async (req, res) => {
  try {
    const dataToUpdate = {
      name: req.body.name,
      email: req.body.email
    };

if (req.body.password) {
  // Langsung masukkan password dari input ke variable dataToUpdate
  dataToUpdate.password = req.body.password;
}
  
    await fetch(`http://localhost:8000/api/users/${req.params.id}`,
      {
        method: 'PUT',
        headers: {
          //'Authorization' API_TOKEN,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToUpdate)
      });
    res.redirect('/users');
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).send('Error updating user');
  }
});
//Hapus Pengguna
app.delete('/users/:id', async (req, res) => {
  try {
    await fetch(`http://localhost:8000/api/users/${req.params.id}`, {
      method: 'DELETE',
      //headers:{'Authorization' API_TOKEN}
    });
    res.redirect('/users');
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).send('Error deleting user');
  }
});

// Route untuk produk
app.get("/products", async (req, res) => {
  try {
    const response = await fetch("http://localhost:8000/api/products/liat");
    const products = await response.json();
    res.render("product", { products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).send("Error fetching products");
  }
});

app.get("/suppliers", async (req, res) => {
  try {
    const response = await fetch("http://localhost:8000/api/suppliers/liat");
    const suppliers = await response.json();
    res.render("supplier", { suppliers: suppliers });
  } catch (error) {
    console.error("error fetching suppliers:", error);
    res.status(500).send("Error fetching suppliers");
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});
