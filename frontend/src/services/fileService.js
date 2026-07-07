import api from '../api/client.js';

export const fileService = {
  async getDashboardStats() {
    const { data } = await api.get('/dashboard/stats');
    return data;
  },
  async listFiles(params) {
    const { data } = await api.get('/files', { params });
    return data;
  },
  async uploadFiles(files, onUploadProgress) {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    const { data } = await api.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress
    });
    return data;
  },
  async renameFile(id, fileName) {
    const { data } = await api.patch(`/files/${id}/rename`, { fileName });
    return data;
  },
  async deleteFile(id) {
    await api.delete(`/files/${id}`);
  },
  downloadUrl(id) {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    return `${baseUrl}/files/${id}/download`;
  }
};
