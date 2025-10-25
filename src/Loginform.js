import React, { useState } from 'react';

const LoginForm = () => {
  // Predefined valid credentials
  const validCredentials = {
    username: 'admin',
    password: 'password123'
  };

  // State for form inputs and messages
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate credentials
    if (formData.username === validCredentials.username && 
        formData.password === validCredentials.password) {
      setMessage('Login successful!');
      setIsError(false);
    } else {
      setMessage('Invalid username or password');
      setIsError(true);
    }
  };

  return (
    <div style={{ maxWidth: '300px', margin: '50px auto' }}>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <button type="submit">Login</button>
      </form>
      
      {message && (
        <div 
          style={{ 
            marginTop: '15px', 
            color: isError ? 'red' : 'green',
            fontWeight: 'bold'
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default LoginForm;