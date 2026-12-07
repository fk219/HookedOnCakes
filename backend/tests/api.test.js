import request from 'supertest';
import app from '../server.js';

const mongoUri = process.env.MONGO_URI;
const hasMongo =
  Boolean(mongoUri) &&
  !mongoUri.includes('username:password') &&
  !mongoUri.includes('cluster.mongodb.net/database');
const describeIfMongo = hasMongo ? describe : describe.skip;

describeIfMongo('User Authentication Tests', () => {
  describe('POST /api/user/register', () => {
    it('should register a new user with valid data', async () => {
      const userData = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'StrongPass123!'
      };

      const response = await request(app)
        .post('/api/user/register')
        .send(userData);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toBeDefined();
    });

    it('should fail registration with weak password', async () => {
      const userData = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'weak'
      };

      const response = await request(app)
        .post('/api/user/register')
        .send(userData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should fail registration with missing fields', async () => {
      const userData = {
        name: 'Test User'
      };

      const response = await request(app)
        .post('/api/user/register')
        .send(userData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/user/login', () => {
    it('should login with valid credentials', async () => {
      // First register a user
      const email = `login${Date.now()}@example.com`;
      const userData = {
        name: 'Login Test User',
        email,
        password: 'StrongPass123!'
      };

      await request(app)
        .post('/api/user/register')
        .send(userData);

      // Then try to login
      const response = await request(app)
        .post('/api/user/login')
        .send({
          email,
          password: 'StrongPass123!'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.token).toBeDefined();
    });

    it('should fail login with invalid credentials', async () => {
      const response = await request(app)
        .post('/api/user/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'WrongPass123!'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});

describeIfMongo('Product API Tests', () => {
  describe('GET /api/product/list', () => {
    it('should return list of products', async () => {
      const response = await request(app)
        .get('/api/product/list');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.products).toBeDefined();
    });

    it('should filter products by category', async () => {
      const response = await request(app)
        .get('/api/product/list?category=Cake');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should search products', async () => {
      const response = await request(app)
        .get('/api/product/list?search=chocolate');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });
});

describeIfMongo('Rate Limiting Tests', () => {
  it('should apply rate limiting to login endpoint', async () => {
    // Make multiple rapid requests
    const promises = [];
    for (let i = 0; i < 10; i++) {
      promises.push(
        request(app)
          .post('/api/user/login')
          .send({
            email: 'test@example.com',
            password: 'wrongpassword'
          })
      );
    }

    const responses = await Promise.all(promises);
    const statusCodes = responses.map(r => r.status);
    
    // At least some should be rate limited (429)
    expect(statusCodes).toContain(429);
  });
});
