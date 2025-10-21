class User {
  constructor() {
    this.users = [];
    this.currentId = 1;
  }

  // Create a new user
  create(userData) {
    const user = {
      id: this.currentId++,
      name: userData.name,
      email: userData.email,
      age: userData.age,
      createdAt: new Date().toISOString()
    };
    this.users.push(user);
    return user;
  }

  // Get all users
  findAll() {
    return this.users;
  }

  // Get user by ID
  findById(id) {
    return this.users.find(user => user.id === parseInt(id));
  }

  // Update user by ID
  update(id, userData) {
    const userIndex = this.users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
      return null;
    }
    
    this.users[userIndex] = {
      ...this.users[userIndex],
      ...userData,
      updatedAt: new Date().toISOString()
    };
    
    return this.users[userIndex];
  }

  // Delete user by ID
  delete(id) {
    const userIndex = this.users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
      return null;
    }
    
    return this.users.splice(userIndex, 1)[0];
  }
}

// Singleton pattern to maintain state across requests
const userModel = new User();
module.exports = userModel;