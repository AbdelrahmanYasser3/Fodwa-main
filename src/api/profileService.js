import axiosClient from './axiosClient';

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
 */

/**
 * GET /profile/
 * Requires Authorization: Bearer token in localStorage
 * @returns {Promise<User>}
 */
export async function getProfile() {
  try {
    const res = await axiosClient.get('profile/');
    return res.data;
  } catch (error) {
    const e = new Error(error?.data?.message || error?.response?.data?.message || error.message || 'Failed to fetch profile');
    e.status = error?.status || error?.response?.status;
    e.data = error?.data || error?.response?.data;
    throw e;
  }
}

export default { getProfile };
