function authenticateUser(username, password) {
  // Predefined credentials
  const validUsername = "admin";
  const validPassword = "secure123";

  // Check if the provided username and password match the predefined values
  return (username === validUsername && password === validPassword) ? "Login Successful!" : "Invalid Credentials!";
}

// Example usage:
const result1 = authenticateUser("admin", "secure123"); // Login Successful!
const result2 = authenticateUser("user", "password");   // Invalid Credentials!
console.log(result1);
console.log(result2);
