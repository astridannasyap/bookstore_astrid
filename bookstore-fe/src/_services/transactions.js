import axios from "axios";

const API = "/api";

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  },
});

export const buyNow = async (book_id, quantity) => {
  const res = await axios.post(`${API}/transactions/buy-now`, {
    book_id,
    quantity,
  }, getHeaders());
  return res.data;
};

export const checkoutCart = async () => {
  const res = await axios.post(`${API}/transactions/checkout-cart`, null, getHeaders());
  return res.data;
};

export const getMyTransactions = async () => {
  const res = await axios.get(`${API}/transactions/my`, getHeaders());
  return res.data;
};

export const getAdminTransactions = async () => {
  const res = await axios.get(`${API}/admin/transactions`, getHeaders());
  return res.data;
};

export const openMidtransSnap = (snapToken, { onSuccess, onPending, onError } = {}) => {
  if (!window.snap) {
    alert("Midtrans Snap belum dimuat.");
    return;
  }
  window.snap.pay(snapToken, {
    onSuccess: (result) => onSuccess?.(result),
    onPending: (result) => onPending?.(result),
    onError:   (result) => onError?.(result),
    onClose:   () => console.log("Popup ditutup"),
  });
};

export const getAllTransactions = async () => {
  const res = await axios.get(`/api/transactions`, getHeaders());
  return res.data;
};