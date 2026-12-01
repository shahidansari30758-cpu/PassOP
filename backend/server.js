import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import { MongoClient, ObjectId } from 'mongodb';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 3000;

/* global process */
const client = new MongoClient(process.env.MONGO_URI);
let itemsCollection;

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    const db = client.db('mydatabase'); 
    itemsCollection = db.collection('items'); 
  } catch (err) {
    console.error('Connection error:', err);
    throw err;
  }
}

async function startServer() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not configured');
  }

  await connectDB();
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

// Test Route
app.get('/', (req, res) => {
  res.send(itemsCollection ? 'hello' : 'Database unavailable');
});

// 1. CREATE
app.post('/items', async (req, res) => {
  try {
    const result = await itemsCollection.insertOne(req.body);
    res.status(201).json({ _id: result.insertedId, ...req.body });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 2. READ
app.get('/items', async (req, res) => {
  try {
    const items = await itemsCollection.find().toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. UPDATE
app.put('/items/:id', async (req, res) => {
  try {
    const result = await itemsCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body }
    );
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4. DELETE
app.delete('/items/:id', async (req, res) => {
  try {
    const result = await itemsCollection.deleteOne({
      _id: new ObjectId(req.params.id)
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

startServer().catch((err) => {
  console.error('Server failed to start:', err.message);
  process.exit(1);
});
