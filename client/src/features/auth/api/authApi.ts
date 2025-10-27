import { api } from "../../../shared";

export const signUpApi = (data: any) =>
  api.post("/auth/sign-up", data, { withCredentials: true });
export const signInApi = (data: any) => api.post("/auth/sign-in", data);
export const logoutApi = () => api.post("/auth/logout", {});
export const isAuthApi = () => api.get("/auth/is-auth");
