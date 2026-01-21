import axios from './axiosClient';

const uploadProfileImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axios
    .post('/files/profile-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data);
};

const uploadBannerImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axios
    .post('/files/banner-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data);
};

const deleteProfileImage = () => axios.delete('/files/profile-image').then((res) => res.data);

const deleteBannerImage = () => axios.delete('/files/banner-image').then((res) => res.data);

const uploadTemp = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axios
    .post('/files/upload-temp', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data);
};

const fileService = {
  uploadProfileImage,
  uploadBannerImage,
  deleteProfileImage,
  deleteBannerImage,
  uploadTemp,
};

export default fileService;
