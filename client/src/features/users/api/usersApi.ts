import { api } from "../../../shared";

export const fetchUsers = async () => {
  const response = await api.get("/users", {withCredentials: true}); // GET /users endpoint
  return response.data; // assuming your backend returns an array of users
};

export const deleteUser = async (id: string) => {
  const response = await api.delete(`/users/${id}`, {withCredentials: true}); // DELETE /users/:id endpoint
  return response.data;
};
