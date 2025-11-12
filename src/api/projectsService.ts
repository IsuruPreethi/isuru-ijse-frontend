import api from "./axiosConfig";
import { Project } from "../types/types";

export const getProjects = () => api.get<Project[]>("/projects");
export const getProject = (id: string) => api.get<Project>(`/projects/${id}`);
export const createProject = (payload: Partial<Project>) => api.post("/projects", payload);
export const updateProject = (id: string, payload: Partial<Project>) => api.put(`/projects/${id}`, payload);
export const deleteProject = (id: string) => api.delete(`/projects/${id}`);
