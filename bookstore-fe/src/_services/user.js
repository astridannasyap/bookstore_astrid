import { API } from "../_api";

export const getUsers = async () => {
  try {
    const response = await API.get("/users", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });

    return response.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};