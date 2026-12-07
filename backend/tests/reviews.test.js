import request from 'supertest';
import app from '../server.js';
import productModel from '../models/productModel.js';

const mongoUri = process.env.MONGO_URI;
const hasMongo =
  Boolean(mongoUri) &&
  !mongoUri.includes('username:password') &&
  !mongoUri.includes('cluster.mongodb.net/database');
const describeIfMongo = hasMongo ? describe : describe.skip;

describeIfMongo('Product Reviews API Tests', () => {
  let authToken;
  let testProductId;

  beforeAll(async () => {
    // Create a test product
    const product = await productModel.create({
      name: 'Test Chocolate Cake',
      description: 'A delicious test chocolate cake',
      images: ['image1.jpg'],
      category: 'Cakes',
      subCategory: 'Chocolate',
      sizes: {
        '1/2 Kg': {
          price: 500,
          portion: 1,
          weight: '0.5 kg',
          serves: '4-6'
        }
      },
      shape: ['Round'],
      crumbFlavor: ['Chocolate']
    });
    testProductId = product._id.toString();

    // Register and login a test user
    const email = `review-test-${Date.now()}@example.com`;
    const registerRes = await request(app)
      .post('/api/user/register')
      .send({
        name: 'Review Test User',
        email,
        password: 'StrongPass123!'
      });

    if (registerRes.body.success) {
      authToken = registerRes.body.token;
    } else {
      const loginRes = await request(app)
        .post('/api/user/login')
        .send({
          email,
          password: 'StrongPass123!'
        });
      authToken = loginRes.body.token;
    }
  }, 10000);

  describe('GET /api/product/:id/reviews', () => {
    it('should return reviews for a product', async () => {
      const response = await request(app)
        .get(`/api/product/${testProductId}/reviews`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body).toHaveProperty('reviews');
      expect(response.body).toHaveProperty('averageRating');
      expect(response.body).toHaveProperty('numReviews');
    });

    it('should handle non-existent product gracefully', async () => {
      const response = await request(app)
        .get('/api/product/nonexistentid/reviews');

      // Should return 404 or 200 with empty reviews
      expect([200, 404]).toContain(response.status);
    });
  });

  describe('POST /api/product/:id/reviews', () => {
    it('should fail without authentication', async () => {
      const response = await request(app)
        .post(`/api/product/${testProductId}/reviews`)
        .send({
          rating: 5,
          review: 'Great product!'
        });

      expect(response.status).toBe(401);
    });

    it('should validate rating is required', async () => {
      const response = await request(app)
        .post(`/api/product/${testProductId}/reviews`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          review: 'Great product!'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should validate rating is between 1-5', async () => {
      const response = await request(app)
        .post(`/api/product/${testProductId}/reviews`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          rating: 10,
          review: 'Invalid rating'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  afterAll(async () => {
    if (testProductId) {
      await productModel.findByIdAndDelete(testProductId);
    }
  });
});
