import axios from "axios";
import { API } from "../_api";

export const getGenres = async () => {
  try {
    const { data } = await API.get("/genres");

    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};


export const createGenre = async (data) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.post(
      "http://127.0.0.1:8000/api/genres",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const showGenre = async (id) => {
  try {
    const { data } = await API.get(`/genres/${id}`);

    return data.data;

  } catch (error) {
    console.log(error);
    throw error;
  }
};


export const updateGenre = async (id, data) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.post(
      `http://127.0.0.1:8000/api/genres/${id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.log(error);
    throw error;
  }
};


export const deleteGenre = async (id) => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await axios.delete(
      `http://127.0.0.1:8000/api/genres/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.log(error);
    throw error;
  }
};