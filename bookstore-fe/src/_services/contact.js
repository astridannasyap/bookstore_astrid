import { API } from "../_api";

const getToken = () => localStorage.getItem("accessToken");

const authHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
});


export const sendContactMessage = async ({ subject, message }) => {
  try {
    const { data } = await API.post(
      "/contact-admin",
      { subject, message },
      { headers: authHeaders() }
    );
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getMyMessages = async () => {
  try {
    const { data } = await API.get("/contact-admin/my-messages", {
      headers: authHeaders(),
    });
    return data.data ?? data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};


export const getAdminMessages = async () => {
  try {
    const { data } = await API.get("/admin/contact-messages", {
      headers: authHeaders(),
    });
    return data.data ?? data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getAdminMessageDetail = async (id) => {
  try {
    const { data } = await API.get(`/admin/contact-messages/${id}`, {
      headers: authHeaders(),
    });
    return data.data ?? data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const replyContactMessage = async (id, adminReply) => {
  try {
    const { data } = await API.post(
      `/admin/contact-messages/${id}/reply`,
      { admin_reply: adminReply },
      { headers: authHeaders() }
    );
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const markMessageAsRead = async (id) => {
  try {
    const { data } = await API.put(
      `/admin/contact-messages/${id}/read`,
      {},
      { headers: authHeaders() }
    );
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};