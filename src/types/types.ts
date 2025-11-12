export interface Project {
  id?: string;
  title?: string;
  summary?: string;
  status?: "PLANNING" | "ACTIVE" | "ON_HOLD" | "COMPLETED" | "ARCHIVED";
  createdAt?: string;
  updatedAt?: string;
}

export interface Milestone {
  id?: string;
  projectId?: string;
  title?: string;
  description?: string;
  createdAt?: string;
  createdById?: string;
}

export interface DocumentItem {
  id?: string;
  name?: string;
  uploadedAt?: string;
  uploadedById?: string;
}

export interface User {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
  password?: string;
  createdAt?: string;
}
