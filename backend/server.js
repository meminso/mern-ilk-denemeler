// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors()); // React'in (Port 3000) bize erişmesine izin ver

// MongoDB Bağlantısı (Yerel Veritabanı)
// Not: Windows'ta bazen 'localhost' yerine '127.0.0.1' kullanmak daha sağlıklıdır.
mongoose.connect('mongodb://127.0.0.1:27017/mern-todo')
    .then(() => console.log('MongoDB Bağlandı!'))
    .catch(err => console.log(err));

// Veritabanı Şeması
const TodoSchema = new mongoose.Schema({
    text: String
});
const Todo = mongoose.model('Todo', TodoSchema);

// Rotalar
app.get('/api/todos', async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
});

app.post('/api/todos', async (req, res) => {
    const newTodo = new Todo({ text: req.body.text });
    await newTodo.save();
    res.json(newTodo);
});

app.listen(5000, () => console.log("Backend 5000 portunda çalışıyor..."));