import request from 'supertest';
import app from '../server.js';

const mongoUri = process.env.MONGO_URI;
const hasMongo =
  Boolean(mongoUri) &&
  !mongoUri.includes('username:password') &&
  !mongoUri.includes('cluster.mongodb.net/database');
const describeIfMongo = hasMongo ? describe : describe.skip;

describeIfMongo('Admin API Tests', () => {
  let adminToken;

  beforeAll(async () => {
    // Try admin login with env credentials
    const loginRes = await request(app)
      .post('/api/user/owner')
      .send({
        email: process.env.ADMIN_EMAIL || 'admin@hookedoncakes.com',
        password: process.env.ADMIN_PASSWORD || 'admin123'
      });

    if (loginRes.body.success) {
      adminToken = loginRes.body.token;
    }
  });

  describe('GET /api/admin/analytics', () => {
    it('should return analytics for admin', async () => {
      // Skip if no admin token
      if (!adminToken) {
        console.log('Skipping admin tests - no admin credentials available');
        return;
      }

      const response = await request(app)
        .get('/api/admin/analytics')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.analytics).toBeDefined();
      expect(response.body.analytics.overview).toBeDefined();
    });

    it('should fail without authentication', async () => {
      const response = await request(app)
        .get('/api/admin/analytics');

      expect(response.status).toBe(401);
    });

    it('should fail with non-admin token', async () => {
      // Register a regular user
      const email = `user-${Date.now()}@example.com`;
      const registerRes = await request(app)
        .post('/api/user/register')
        .send({
          name: 'Regular User',
          email,
          password: 'StrongPass123!'
        });

      if (registerRes.body.token) {
        const response = await request(app)
          .get('/api/admin/analytics')
          .set('Authorization', `Bearer ${registerRes.body.token}`);

        expect(response.status).toBe(401);
      }
    });
  });

  describe('GET /api/admin/users', () => {
    it('should return user list for admin', async () => {
      if (!adminToken) return;

      const response = await request(app)
        .get('/api/admin/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.users).toBeDefined();
    });
  });

  describe('GET /api/order/admin/list', () => {
    it('should return all orders for admin', async () => {
      if (!adminToken) return;

      const response = await request(app)
        .get('/api/order/admin/list')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.orders).toBeDefined();
    });
  });
});
