import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/authService';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountType, setAccountType] = useState('personal');

  const [address, setAddress] = useState({ country: '', city: '', street: '', building_number: '', apartment_number: '' });

  const [personalAccount, setPersonalAccount] = useState({ gender: '', date_of_birth: '', specialization: '', general_job: '', skills: [] });
  const [companyAccount, setCompanyAccount] = useState({ business_sector: '', tax_number: '', services_offered: [] });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSkillAdd = (skill) => {
    if (!skill) return;
    setPersonalAccount((p) => ({ ...p, skills: Array.from(new Set([...p.skills, skill])) }));
  };

  const handleServiceAdd = (s) => {
    if (!s) return;
    setCompanyAccount((c) => ({ ...c, services_offered: Array.from(new Set([...c.services_offered, s])) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Basic client-side validation
    if (!email && !phoneNumber) {
      setError('Please provide an email or phone number');
      return;
    }
    if (!fullName) {
      setError('Full name is required');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        email,
        phone_number: phoneNumber,
        country_code: countryCode,
        full_name: fullName,
        password,
        confirm_password: confirmPassword,
        account_type: accountType,
        address,
      };

      if (accountType === 'personal') payload.personal_account = personalAccount;
      if (accountType === 'company') payload.company_account = companyAccount;

      const res = await authService.signup(payload);
      const token = res?.token || res?.accessToken || res?.data?.token;
      if (token) localStorage.setItem('token', token);
      setSuccess(true);
      // show Arabic success message and redirect to login
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      if (err?.fieldErrors && Object.keys(err.fieldErrors).length) {
        setFieldErrors(err.fieldErrors);
        setError(Object.values(err.fieldErrors).join(' '));
      } else {
        setError(err?.message || 'Signup failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 720, margin: '24px auto', padding: 20 }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%' }} required />
          </div>
          <div>
            <label>Phone number</label>
            <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} style={{ width: '100%' }} />
          </div>
          <div>
            <label>Country code</label>
            <input value={countryCode} onChange={(e) => setCountryCode(e.target.value)} style={{ width: '100%' }} />
          </div>
          <div>
            <label>Full name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: '100%' }} required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%' }} required />
          </div>
          <div>
            <label>Confirm password</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={{ width: '100%' }} required />
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <label>Account type</label>
          <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
            <option value="personal">Personal</option>
            <option value="company">Company</option>
          </select>
        </div>

        <fieldset style={{ marginTop: 12 }}>
          <legend>Address</legend>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input placeholder="Country" value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
            <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
            <input placeholder="Street" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
            <input placeholder="Building number" value={address.building_number} onChange={(e) => setAddress({ ...address, building_number: e.target.value })} />
            <input placeholder="Apartment number" value={address.apartment_number} onChange={(e) => setAddress({ ...address, apartment_number: e.target.value })} />
          </div>
        </fieldset>

        {accountType === 'personal' && (
          <fieldset style={{ marginTop: 12 }}>
            <legend>Personal Account</legend>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <input placeholder="Gender" value={personalAccount.gender} onChange={(e) => setPersonalAccount({ ...personalAccount, gender: e.target.value })} />
              <input placeholder="Date of birth (YYYY-MM-DD)" value={personalAccount.date_of_birth} onChange={(e) => setPersonalAccount({ ...personalAccount, date_of_birth: e.target.value })} />
              <input placeholder="Specialization" value={personalAccount.specialization} onChange={(e) => setPersonalAccount({ ...personalAccount, specialization: e.target.value })} />
              <input placeholder="General job" value={personalAccount.general_job} onChange={(e) => setPersonalAccount({ ...personalAccount, general_job: e.target.value })} />
              <div style={{ gridColumn: '1 / -1' }}>
                <label>Skills (comma separated)</label>
                <input
                  value={personalAccount.skills.join(', ')}
                  onChange={(e) => setPersonalAccount({ ...personalAccount, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </fieldset>
        )}

        {accountType === 'company' && (
          <fieldset style={{ marginTop: 12 }}>
            <legend>Company Account</legend>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <input placeholder="Business sector" value={companyAccount.business_sector} onChange={(e) => setCompanyAccount({ ...companyAccount, business_sector: e.target.value })} />
              <input placeholder="Tax number" value={companyAccount.tax_number} onChange={(e) => setCompanyAccount({ ...companyAccount, tax_number: e.target.value })} />
              <div style={{ gridColumn: '1 / -1' }}>
                <label>Services offered (comma separated)</label>
                <input
                  value={companyAccount.services_offered.join(', ')}
                  onChange={(e) => setCompanyAccount({ ...companyAccount, services_offered: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </fieldset>
        )}

        {error && <div style={{ color: 'red', marginTop: 12 }}>{error}</div>}
        {fieldErrors && Object.keys(fieldErrors).length > 0 && (
          <div style={{ color: 'red', marginTop: 8 }}>
            {Object.entries(fieldErrors).map(([k, v]) => (
              <div key={k}><strong>{k}:</strong> {v}</div>
            ))}
          </div>
        )}
        {success && <div style={{ color: 'green', marginTop: 12 }}>تم إنشاء الحساب بنجاح</div>}

        <div style={{ marginTop: 12 }}>
          <button type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign up'}</button>
        </div>
      </form>
    </div>
  );
}
