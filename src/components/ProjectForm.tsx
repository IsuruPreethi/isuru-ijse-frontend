import React, { useState } from "react";
import { Project } from "../types/types";

interface Props {
  onSave: (p: Partial<Project>) => void;
  initial?: Partial<Project>;
}

const ProjectForm: React.FC<Props> = ({ onSave, initial }) => {
  const [title, setTitle] = useState(initial?.title || "");
  const [summary, setSummary] = useState(initial?.summary || "");
  const [status, setStatus] = useState(initial?.status || "PLANNING");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ title, summary, status });
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-2">
        <input className="form-control" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div className="mb-2">
        <textarea className="form-control" placeholder="Summary" value={summary} onChange={(e) => setSummary(e.target.value)} rows={3} />
      </div>
      <div className="mb-2">
        <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value as any)}
>
          <option value="PLANNING">PLANNING</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="ON_HOLD">ON_HOLD</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="ARCHIVED">ARCHIVED</option>
        </select>
      </div>
      <button className="btn btn-primary">Save</button>
    </form>
  );
};

export default ProjectForm;
