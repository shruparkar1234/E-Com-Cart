import axios from 'axios';

const API_BASE_URL = '/api';

export const productsAPI = {
  getAll: () => axios.get(`${API_BASE_URL}/products`),
  getById: (id) => axios.get(`${API_BASE_URL}/products/${id}`)
};

export const cartAPI = {
  get: () => axios.get(`${API_BASE_URL}/cart`),
  addItem: (productId, quantity = 1) => 
    axios.post(`${API_BASE_URL}/cart`, { productId, quantity }),
  updateItem: (itemId, quantity) => 
    axios.put(`${API_BASE_URL}/cart/${itemId}`, { quantity }),
  removeItem: (itemId) => 
    axios.delete(`${API_BASE_URL}/cart/${itemId}`),
  clear: () => axios.delete(`${API_BASE_URL}/cart`)
};

export const checkoutAPI = {
  process: (customerName, customerEmail, cartItems) =>
    axios.post(`${API_BASE_URL}/checkout`, {
      customerName,
      customerEmail,
      cartItems
    })
};
