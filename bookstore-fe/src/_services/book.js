import axios from "axios";
import { API } from "../_api";

export const getBooks = async () => {
  const { data } = await API.get("/books");

  console.log("response books:", data);

  return data.data;
};

export const createBook = async (formData) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.post(
      "http://127.0.0.1:8000/api/books",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const showBook = async (id) => {
  try {
    const { data } = await API.get(`/books/${id}`);

    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateBook = async (id, formData) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.post(
      `http://127.0.0.1:8000/api/books/${id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteBook = async (id) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.delete(`http://127.0.0.1:8000/api/books/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
