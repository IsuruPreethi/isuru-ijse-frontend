import React, { useState } from "react";
import { Milestone } from "../types/types";

interface Props {
  onSave: (m: Partial<Milestone>) => void;
  initial?: Partial<Milestone>;
}

const MilestoneForm: React.FC<Props> = ({ onSave, initial }) => {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ title, description });
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-2">
        <input className="form-control" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div className="mb-2">
        <textarea className="form-control" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
      </div>
      <button className="btn btn-primary">Add Milestone</button>
    </form>
  );
};

export default MilestoneForm;
