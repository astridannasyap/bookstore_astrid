import axios from "axios";
import { API } from "../_api";

export const getAuthors = async () => {
  try {
    const { data } = await API.get("/authors");

    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const createAuthor = async (formData) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.post(
      "http://127.0.0.1:8000/api/authors",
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

export const showAuthor = async (id) => {
  try {
    const { data } = await API.get(`/authors/${id}`);

    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateAuthor = async (id, formData) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.post(
      `http://127.0.0.1:8000/api/authors/${id}`,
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

export const deleteAuthor = async (id) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.delete(
      `http://127.0.0.1:8000/api/authors/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
