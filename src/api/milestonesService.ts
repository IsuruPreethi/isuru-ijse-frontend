import api from "./axiosConfig";
import { Milestone } from "../types/types";

export const getMilestonesForProject = (projectId: string) =>
  api.get<Milestone[]>(`/projects/${projectId}/milestones`);

export const createMilestone = (projectId: string, payload: Partial<Milestone>) =>
  api.post(`/projects/${projectId}/milestones`, payload);

export const updateMilestone = (id: string, payload: Partial<Milestone>) =>
  api.put(`/milestones/${id}`, payload);

export const deleteMilestone = (id: string) => api.delete(`/milestones/${id}`);
