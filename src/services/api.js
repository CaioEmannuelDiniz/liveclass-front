import axios from 'axios';

// Cria uma instância personalizada do Axios
const api = axios.create({
  baseURL: 'http://localhost:3000' // Define o endereço do seu BACKEND
});

// Este é o "Interceptor". Ele roda ANTES de cada requisição sair.
api.interceptors.request.use((config) => {
  // 1. Busca o token que você guardou no Login
  const token = localStorage.getItem('token'); 
  
  // 2. Se o token existir, ele "carimba" a requisição
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

export default api;