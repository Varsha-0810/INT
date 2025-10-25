import React, { useState } from 'react';

const PasswordValidator = () => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState('');

  const validatePassword = (input) => {
    setPassword(input);

    if (input.length === 0) {
      setStrength('');
      return;
    }

    // Check requirements
    const hasMinLength = input.length >= 8;
    const hasUppercase = /[A-Z]/.test(input);
    const hasNumber = /[0-9]/.test(input);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(input);

    const requirementsMet = [hasMinLength, hasUppercase, hasNumber, hasSpecialChar].filter(Boolean).length;

    // Determine strength
    if (requirementsMet === 4) {
      setStrength('Strong');
    } else if (requirementsMet >= 2) {
      setStrength('Medium');
    } else {
      setStrength('Weak');
    }
  };

  const getBorderColor = () => {
    switch (strength) {
      case 'Strong': return '#22c55e'; // green
      case 'Medium': return '#eab308'; // yellow
      case 'Weak': return '#ef4444'; // red
      default: return '#d1d5db'; // gray
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <input
        type="password"
        value={password}
        onChange={(e) => validatePassword(e.target.value)}
        placeholder="Enter password"
        style={{
          padding: '8px 12px',
          border: `2px solid ${getBorderColor()}`,
          borderRadius: '4px',
          width: '200px',
          outline: 'none'
        }}
      />
      {strength && (
        <div style={{ marginTop: '8px', fontSize: '14px' }}>
          Password Strength: <strong>{strength}</strong>
        </div>
      )}
    </div>
  );
};

export default PasswordValidator;