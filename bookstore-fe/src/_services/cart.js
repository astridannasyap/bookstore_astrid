import axios from "axios";

const API = "/api";

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  },
});

export const getCarts = async () => {
  const res = await axios.get(`${API}/cart`, getHeaders());
  return Array.isArray(res.data) ? res.data : (res.data.data ?? []);
};

export const addToCart = async (book_id, quantity = 1) => {
  const res = await axios.post(`${API}/cart`, { book_id, quantity }, getHeaders());
  return res.data;
};

export const removeCartItem = async (cartId) => {
  const res = await axios.delete(`${API}/cart/${cartId}`, getHeaders());
  return res.data;
};

export const clearCart = async () => {
  const res = await axios.delete(`${API}/cart/clear`, getHeaders());
  return res.data;
};