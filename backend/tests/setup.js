import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod;

// The test files check whether MONGO_URI looks real before they import the app.
// Set a safe placeholder now; the real memory-server URI is assigned in beforeAll.
process.env.MONGO_URI = 'mongodb://127.0.0.1:27018/hookedoncakes_test';
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'hookedoncakes-test-secret';

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongod.getUri('hookedoncakes_test');
  await mongoose.connect(process.env.MONGO_URI);
}, 120000);

afterAll(async () => {
  await mongoose.connection.close();
  if (mongod) await mongod.stop();
}, 30000);
