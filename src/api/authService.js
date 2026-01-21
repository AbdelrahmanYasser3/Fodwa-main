import axiosClient from './axiosClient';

/**
 * @typedef {Object} Login
 * @property {string} [email] - User email (one of email or phone_number required)
 * @property {string} [phone_number] - User phone number (one of email or phone_number required)
 * @property {string} password - User password
 */

/**
 * @typedef {Object} SignUp
 * @property {string} email
 * @property {string} phone_number
 * @property {string} country_code
 * @property {string} full_name
 * @property {string} password
 * @property {string} confirm_password
 * @property {"personal"|"company"} account_type
 * @property {Object} address
 * @property {string} address.country
 * @property {string} address.city
 * @property {string} address.street
 * @property {string} address.building_number
 * @property {string} address.apartment_number
 * @property {Object} [personal_account]
 * @property {string} personal_account.gender
 * @property {string} personal_account.date_of_birth
 * @property {string} personal_account.specialization
 * @property {string} personal_account.general_job
 * @property {string[]} personal_account.skills
 * @property {Object} [company_account]
 * @property {string} company_account.business_sector
 * @property {string} company_account.tax_number
 * @property {string[]} company_account.services_offered
 */

/**
 * @typedef {Object} ForgotPassword
 * @property {string} [email]
 * @property {string} [phone_number]
 */

/**
 * @typedef {Object} VerifyCode
 * @property {string} [email]
 * @property {string} [phone_number]
 * @property {string} code
 */

/**
 * @typedef {Object} ResetPassword
 * @property {string} token
 * @property {string} password
 * @property {string} confirm_password
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} phone_number
 * @property {string} full_name
 * @property {string} account_type
 * @property {Object} address
 * @property {Object} personal_account
 * @property {Object} company_account
 * @property {string} [token] - JWT token (when returned)
 */

function _formatError(err) {
  // Accept either an axios error or a response-like object
  const response = err?.response || err;
  const data = response?.data || {};
  const status = response?.status;

  // Prefer 'detail' or 'message' fields returned by backend
  const message = data?.detail || data?.message || data?.non_field_errors || data?.error || response?.statusText || 'Request failed';

  // Collect field validation errors into a simple map of strings
  const fieldErrors = {};
  if (data && typeof data === 'object') {
    Object.keys(data).forEach((key) => {
      if (key === 'detail' || key === 'message' || key === 'non_field_errors' || key === 'error') return;
      const val = data[key];
      if (Array.isArray(val)) fieldErrors[key] = val.join(' ');
      else if (typeof val === 'object') fieldErrors[key] = JSON.stringify(val);
      else fieldErrors[key] = String(val);
    });
  }

  const e = new Error(typeof message === 'string' ? message : JSON.stringify(message));
  e.status = status;
  e.data = data;
  e.fieldErrors = fieldErrors;
  throw e;
}

/**
 * POST /login/
 * @param {Login} data
 * @returns {Promise<{user: User, token?: string}>}
 */
export async function login(data) {
  try {
    const res = await axiosClient.post('login/', data);
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /signup/
 * @param {SignUp} data
 * @returns {Promise<{user: User, token?: string}>}
 */
export async function signup(data) {
  try {
    const res = await axiosClient.post('signup/', data);
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /forgot-password/
 * @param {ForgotPassword} data
 * @returns {Promise<Object>}
 */
export async function forgotPassword(data) {
  try {
    const res = await axiosClient.post('forgot-password/', data);
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /verify-code/
 * @param {VerifyCode} data
 * @returns {Promise<Object>}
 */
export async function verifyResetCode(data) {
  try {
    const res = await axiosClient.post('verify-code/', data);
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /reset-password/
 * @param {ResetPassword} data
 * @returns {Promise<Object>}
 */
export async function resetPassword(data) {
  try {
    const res = await axiosClient.post('reset-password/', data);
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * GET /profile/
 * Requires Authorization header (Bearer token)
 * @returns {Promise<User>}
 */
export async function getProfile() {
  try {
    const res = await axiosClient.get('profile/');
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /google-login/
 * @returns {Promise<Object>}
 */
export async function googleLogin(payload) {
  try {
    const res = await axiosClient.post('google-login/', payload || {});
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /apple-login/
 * @returns {Promise<Object>}
 */
export async function appleLogin(payload) {
  try {
    const res = await axiosClient.post('apple-login/', payload || {});
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

/**
 * POST /guest-access/
 * @returns {Promise<Object>}
 */
export async function guestAccess() {
  try {
    const res = await axiosClient.post('guest-access/');
    return res.data;
  } catch (error) {
    _formatError(error.response || error);
  }
}

const authService = {
  login,
  signup,
  forgotPassword,
  verifyResetCode,
  resetPassword,
  getProfile,
  googleLogin,
  appleLogin,
  guestAccess,
};

export default authService;
