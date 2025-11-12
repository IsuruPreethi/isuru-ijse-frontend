import React, { useEffect, useState } from "react";
import { listDocuments, uploadDocument, deleteDocument } from "../api/documentsService";
import { DocumentItem } from "../types/types";

const Documents: React.FC = () => {
  const [docs, setDocs] = useState<DocumentItem[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const load = async () => {
    const res = await listDocuments();
    setDocs(res.data);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Pick a file");
    const fd = new FormData();
    fd.append("file", file);
    await uploadDocument(fd);
    setFile(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete file?")) return;
    await deleteDocument(id);
    load();
  };

  return (
    <div className="container mt-4">
      <h3>Documents</h3>

      <form onSubmit={submit} className="mb-3">
        <input type="file" className="form-control mb-2" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button className="btn btn-primary">Upload</button>
      </form>

      <table className="table">
        <thead><tr><th>Name</th><th>Uploaded At</th><th>Actions</th></tr></thead>
        <tbody>
          {docs.map(d => (
            <tr key={d.id}>
              <td><a href={`http://localhost:8080/api/documents/download/${d.id}`} target="_blank" rel="noreferrer">{d.name}</a></td>
              <td>{d.uploadedAt ? new Date(d.uploadedAt).toLocaleString() : "-"}</td>
              <td><button className="btn btn-sm btn-danger" onClick={() => remove(d.id!)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Documents;
