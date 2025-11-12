import api from "./axiosConfig";
import { User } from "../types/types";

export const getUsers = () => api.get<User[]>("/users");
export const createUser = (payload: Partial<User>) => api.post("/users", payload);
export const updateUser = (id: string, payload: Partial<User>) => api.put(`/users/${id}`, payload);
export const deleteUser = (id: string) => api.delete(`/users/${id}`);
