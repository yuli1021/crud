const request = require('supertest');
const app = require('../src/app');

describe('User CRUD Operations', () => {
  let createdUserId;

  beforeEach(() => {
    // Reset user data before each test
    const User = require('../models/User');
    User.users = [];
    User.currentId = 1;
  });

  describe('POST /api/users', () => {
    it('should create a new user with valid data', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(userData.name);
      expect(response.body.data.email).toBe(userData.email);
      expect(response.body.data.age).toBe(userData.age);
      expect(response.body.data.id).toBe(1);
      expect(response.body.data.createdAt).toBeDefined();

      createdUserId = response.body.data.id;
    });

    it('should return error when name is missing', async () => {
      const userData = {
        email: 'john@example.com',
        age: 30
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Name and email are required');
    });

    it('should return error when email is missing', async () => {
      const userData = {
        name: 'John Doe',
        age: 30
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Name and email are required');
    });
  });

  describe('GET /api/users', () => {
    beforeEach(async () => {
      // Create a test user
      await request(app)
        .post('/api/users')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com',
          age: 25
        });
    });

    it('should get all users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.count).toBe(1);
    });
  });

  describe('GET /api/users/:id', () => {
    beforeEach(async () => {
      const response = await request(app)
        .post('/api/users')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com',
          age: 25
        });
      createdUserId = response.body.data.id;
    });

    it('should get user by ID', async () => {
      const response = await request(app)
        .get(`/api/users/${createdUserId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdUserId);
      expect(response.body.data.name).toBe('Jane Doe');
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .get('/api/users/999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('User not found');
    });
  });

  describe('PUT /api/users/:id', () => {
    beforeEach(async () => {
      const response = await request(app)
        .post('/api/users')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com',
          age: 25
        });
      createdUserId = response.body.data.id;
    });

    it('should update user successfully', async () => {
      const updateData = {
        name: 'Jane Smith',
        age: 26
      };

      const response = await request(app)
        .put(`/api/users/${createdUserId}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Jane Smith');
      expect(response.body.data.age).toBe(26);
      expect(response.body.data.email).toBe('jane@example.com'); // Should remain unchanged
      expect(response.body.data.updatedAt).toBeDefined();
    });

    it('should return 404 for non-existent user update', async () => {
      const response = await request(app)
        .put('/api/users/999')
        .send({ name: 'New Name' })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('User not found');
    });
  });

  describe('DELETE /api/users/:id', () => {
    beforeEach(async () => {
      const response = await request(app)
        .post('/api/users')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com',
          age: 25
        });
      createdUserId = response.body.data.id;
    });

    it('should delete user successfully', async () => {
      const response = await request(app)
        .delete(`/api/users/${createdUserId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdUserId);
      expect(response.body.message).toBe('User deleted successfully');

      // Verify user is actually deleted
      await request(app)
        .get(`/api/users/${createdUserId}`)
        .expect(404);
    });

    it('should return 404 for non-existent user deletion', async () => {
      const response = await request(app)
        .delete('/api/users/999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('User not found');
    });
  });
});