import React, { useEffect, useState } from "react";
import { getProjects, createProject, deleteProject, updateProject } from "../api/projectsService";
import { Project } from "../types/types";
import ProjectForm from "../components/ProjectForm";
import { useNavigate, Link } from "react-router-dom";

const ProjectsList: React.FC = () => {
  const [list, setList] = useState<Project[]>([]);
  const navigate = useNavigate();

  const load = async () => {
    const res = await getProjects();
    setList(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (payload: Partial<Project>) => {
    await createProject(payload);
    load();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete project?")) return;  // 🔥 FIXED
    await deleteProject(id);
    load();
  };

  const changeStatus = async (id: string, status: string) => {
    await updateProject(id, { status: status as any }); // already fixed
    load();
  };

  return (
    <div className="container mt-4">
      <h3>Projects</h3>
      <div className="row">
        <div className="col-md-5">
          <h5>Create Project</h5>
          <ProjectForm onSave={handleCreate} />
        </div>
        <div className="col-md-7">
          <table className="table">
            <thead>
              <tr><th>Title</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {list.map(p => (
                <tr key={p.id}>
                  <td><Link to={`/projects/${p.id}`}>{p.title}</Link></td>
                  <td>{p.status}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => navigate(`/projects/${p.id}`)}>Open</button>
                    <button className="btn btn-sm btn-outline-warning me-1" onClick={() => changeStatus(p.id!, "ACTIVE")}>Set Active</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id!)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectsList;
