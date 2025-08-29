function authenticateUser(username, password) {
    const validUsername = "admin";
    const validPassword = "secure123";
  

    return (username === validUsername && password === validPassword) ? "Login Successful!" : "Invalid Credentials!";
  }
  
  const result1 = authenticateUser("admin", "secure123");
  const result2 = authenticateUser("user", "password");   
  console.log(result1);
  console.log(result2);
  

  