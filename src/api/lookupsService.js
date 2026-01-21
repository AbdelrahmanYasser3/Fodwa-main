import axios from './axiosClient';

export const getCountries = () =>
  axios.get('/lookups/countries').then((res) => res.data);

export const getCities = (countryCode) =>
  axios.get(`/lookups/cities/${encodeURIComponent(countryCode)}`).then((res) => res.data);

export const getSkills = () => axios.get('/lookups/skills').then((res) => res.data);

export const searchSkills = (q) =>
  axios.get('/lookups/skills/search', { params: { q } }).then((res) => res.data);

export const getServices = () => axios.get('/lookups/services').then((res) => res.data);

export const searchServices = (q) =>
  axios.get('/lookups/services/search', { params: { q } }).then((res) => res.data);

export const getSectors = () => axios.get('/lookups/sectors').then((res) => res.data);

export const getJobs = () => axios.get('/lookups/jobs').then((res) => res.data);

export const getSpecializations = () =>
  axios.get('/lookups/specializations').then((res) => res.data);

export const getSpecializationsBySector = (sectorId) =>
  axios
    .get(`/lookups/specializations/by-sector/${encodeURIComponent(sectorId)}`)
    .then((res) => res.data);

const lookupsService = {
  getCountries,
  getCities,
  getSkills,
  searchSkills,
  getServices,
  searchServices,
  getSectors,
  getJobs,
  getSpecializations,
  getSpecializationsBySector,
};

export default lookupsService;
