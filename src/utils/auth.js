// Auth utility functions for localStorage management

// Store user data in localStorage
export const saveUser = (userData) => {
  try {
    const users = getUsers();
    const existingUserIndex = users.findIndex(user => user.email === userData.email);
    
    if (existingUserIndex !== -1) {
      // Update existing user
      users[existingUserIndex] = { ...users[existingUserIndex], ...userData };
    } else {
      // Add new user
      users.push(userData);
    }
    
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  } catch (error) {
    console.error('Error saving user:', error);
    return false;
  }
};

// Get all users from localStorage
export const getUsers = () => {
  try {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

// Get user by email
export const getUserByEmail = (email) => {
  try {
    const users = getUsers();
    return users.find(user => user.email === email);
  } catch (error) {
    console.error('Error getting user by email:', error);
    return null;
  }
};

// Authenticate user (login)
export const loginUser = (email, password) => {
  try {
    const user = getUserByEmail(email);
    
    if (user && user.password === password) {
      // Store current session
      const sessionData = {
        email: user.email,
        name: user.name,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem('currentUser', JSON.stringify(sessionData));
      return { success: true, user: sessionData };
    }
    
    return { success: false, message: 'Invalid email or password' };
  } catch (error) {
    console.error('Error logging in:', error);
    return { success: false, message: 'An error occurred during login' };
  }
};

// Register new user (sign up)
export const registerUser = (userData) => {
  try {
    const users = getUsers();
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === userData.email);
    if (existingUser) {
      return { success: false, message: 'User with this email already exists' };
    }
    
    // Add new user
    const newUser = {
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login after registration
    const sessionData = {
      email: newUser.email,
      name: newUser.name,
      loginTime: new Date().toISOString()
    };
    localStorage.setItem('currentUser', JSON.stringify(sessionData));
    
    return { success: true, user: sessionData };
  } catch (error) {
    console.error('Error registering user:', error);
    return { success: false, message: 'An error occurred during registration' };
  }
};

// Get current logged in user
export const getCurrentUser = () => {
  try {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

// Logout user
export const logoutUser = () => {
  try {
    localStorage.removeItem('currentUser');
    return true;
  } catch (error) {
    console.error('Error logging out:', error);
    return false;
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

