import React, { useState } from 'react';

const PasswordForm = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validatePassword = (pass) => {
    const errors = [];
    
    if (pass.length < 8) {
      errors.push('at least 8 characters');
    }
    if (!/(?=.*[a-z])/.test(pass)) {
      errors.push('one lowercase letter');
    }
    if (!/(?=.*[A-Z])/.test(pass)) {
      errors.push('one uppercase letter');
    }
    if (!/(?=.*\d)/.test(pass)) {
      errors.push('one number');
    }
    if (!/(?=.*[@$!%*?&])/.test(pass)) {
      errors.push('one special character (@$!%*?&)');
    }
    
    return errors;
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    
    const passwordErrors = validatePassword(newPassword);
    const confirmError = newPassword !== confirmPassword && confirmPassword ? 'Passwords do not match' : '';
    
    setErrors({
      password: passwordErrors.length > 0 ? `Password must contain: ${passwordErrors.join(', ')}` : '',
      confirm: confirmError
    });
  };

  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);
    
    const confirmError = password !== newConfirmPassword && newConfirmPassword ? 'Passwords do not match' : '';
    
    setErrors({
      ...errors,
      confirm: confirmError
    });
  };

  return (
    <div className="password-form">
      <h2>Password Setup</h2>
      
      <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="Enter your password"
        />
        {errors.password && <div className="error-message">{errors.password}</div>}
        {!errors.password && password && <div className="success-message">Password is strong</div>}
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password:</label>
        <input
          type="password"
          id="confirmPassword"
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          placeholder="Confirm your password"
        />
        {errors.confirm && <div className="error-message">{errors.confirm}</div>}
        {!errors.confirm && confirmPassword && password === confirmPassword && (
          <div className="success-message">Passwords match</div>
        )}
      </div>
    </div>
  );
};

export default PasswordForm;