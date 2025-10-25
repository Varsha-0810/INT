import React, { useState } from 'react';

const PasswordInput = () => {
  const [password, setPassword] = useState('');

  const rules = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        style={{
          padding: '8px',
          marginBottom: '10px',
          width: '200px'
        }}
      />
      
      <div>
        <div style={{ color: rules.minLength ? 'green' : 'red' }}>
          ✓ At least 8 characters
        </div>
        <div style={{ color: rules.hasUppercase ? 'green' : 'red' }}>
          ✓ At least one uppercase letter
        </div>
        <div style={{ color: rules.hasNumber ? 'green' : 'red' }}>
          ✓ At least one number
        </div>
        <div style={{ color: rules.hasSpecialChar ? 'green' : 'red' }}>
          ✓ At least one special character
        </div>
      </div>
    </div>
  );
};

export default PasswordInput;