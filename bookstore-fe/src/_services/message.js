import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/admin/contact-messages";

const getToken = () => {
  return localStorage.getItem("accessToken");
};

export const getMessages = async () => {
  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
    });

    return response.data.data || response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const showMessage = async (id) => {
  try {
    const response = await axios.get(
      `${API_URL}/${id}`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          Accept: "application/json",
        },
      }
    );

    return response.data.data || response.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateMessageStatus = async (
  id,
  payload
) => {
  try {
    const response = await axios.put(
      `${API_URL}/${id}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          Accept: "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteMessage = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/${id}`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          Accept: "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log(error);
  }
};