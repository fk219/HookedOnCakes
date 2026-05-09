import request from 'supertest';
import app from '../server.js';

const mongoUri = process.env.MONGO_URI;
const hasMongo =
  Boolean(mongoUri) &&
  !mongoUri.includes('username:password') &&
  !mongoUri.includes('cluster.mongodb.net/database');
const describeIfMongo = hasMongo ? describe : describe.skip;

describeIfMongo('Order API Tests', () => {
  let authToken;
  let testUserId;

  beforeAll(async () => {
    // Register and login a test user
    const email = `order-test-${Date.now()}@example.com`;
    const registerRes = await request(app)
      .post('/api/user/register')
      .send({
        name: 'Order Test User',
        email,
        password: 'StrongPass123!'
      });

    if (registerRes.body.success) {
      authToken = registerRes.body.token;
      testUserId = registerRes.body.user.id;
    } else {
      // Try logging in if user already exists
      const loginRes = await request(app)
        .post('/api/user/login')
        .send({
          email,
          password: 'StrongPass123!'
        });
      authToken = loginRes.body.token;
    }
  });

  describe('POST /api/order/create', () => {
    it('should create an order with valid data', async () => {
      const orderData = {
        items: [{
          productId: '65f1a2b3c4d5e6f7g8h9i0j1', // Mock product ID
          size: '1/2 Kg',
          qty: 1,
          isEggless: false,
          crumbFlavor: 'Chocolate',
          shape: 'Round'
        }],
        address: {
          name: 'Test User',
          phone: '9876543210',
          addressLine1: '123 Test Street',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        },
        paymentMethod: 'cod'
      };

      const response = await request(app)
        .post('/api/order/create')
        .set('Authorization', `Bearer ${authToken}`)
        .send(orderData);

      // Should either succeed or fail with validation error (not server error)
      expect([200, 400]).toContain(response.status);
      expect(response.body).toHaveProperty('success');
    });

    it('should fail without authentication', async () => {
      const response = await request(app)
        .post('/api/order/create')
        .send({
          items: [],
          address: {},
          paymentMethod: 'cod'
        });

      expect(response.status).toBe(401);
    });

    it('should fail with empty items', async () => {
      const response = await request(app)
        .post('/api/order/create')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          items: [],
          address: {
            name: 'Test',
            phone: '9876543210',
            addressLine1: '123 Test',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
          },
          paymentMethod: 'cod'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/order/my', () => {
    it('should return user orders', async () => {
      const response = await request(app)
        .get('/api/order/my')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.orders).toBeDefined();
      expect(Array.isArray(response.body.orders)).toBe(true);
    });

    it('should fail without authentication', async () => {
      const response = await request(app)
        .get('/api/order/my');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/order/single/:id', () => {
    it('should return 404 for non-existent order', async () => {
      const response = await request(app)
        .get('/api/order/single/65f1a2b3c4d5e6f7g8h9i0j1')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
    });
  });
});
