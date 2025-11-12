import api from "./axiosConfig";
import { DocumentItem } from "../types/types";

export const uploadDocument = (formData: FormData) =>
  api.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const listDocuments = () => api.get<DocumentItem[]>("/documents");
export const deleteDocument = (id: string) => api.delete(`/documents/${id}`);
