import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setLoading(true);
    try {
      const payload = { password };
      if (email) payload.email = email;
      else if (phone) payload.phone_number = phone;

      const data = await login(payload);
      const token = data?.token || data?.accessToken || data?.data?.token || data?.data?.accessToken;
      if (token) {
        localStorage.setItem('token', token);
      }
      setSuccess(true);
      // Redirect after short delay
      setTimeout(() => navigate('/dashboard'), 700);
    } catch (err) {
      // Prefer field errors if present
      if (err?.fieldErrors && Object.keys(err.fieldErrors).length) {
        setFieldErrors(err.fieldErrors);
        setError(Object.values(err.fieldErrors).join(' '));
      } else {
        // Map credential-related messages to Arabic fallback
        const msg = String(err?.message || err?.data?.message || 'Login failed').toLowerCase();
        const credentialKeywords = ['credential', 'email', 'password', 'invalid', 'incorrect'];
        const isCredentialError = credentialKeywords.some((k) => msg.includes(k));
        setError(isCredentialError ? 'الإيميل غير صحيح أو كلمة المرور غير صحيحة' : err?.message || 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '48px auto', padding: 24 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Email (or leave empty to use phone)</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Phone number (or leave empty to use email)</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+201234567890"
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
        {fieldErrors?.non_field_errors && <div style={{ color: 'red', marginBottom: 12 }}>{fieldErrors.non_field_errors}</div>}
        {success && <div style={{ color: 'green', marginBottom: 12 }}>تم تسجيل الدخول بنجاح</div>}

        <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}
