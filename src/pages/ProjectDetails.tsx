import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProject } from "../api/projectsService";
import { getMilestonesForProject, createMilestone, deleteMilestone } from "../api/milestonesService";
import { Project, Milestone } from "../types/types";
import MilestoneForm from "../components/MilestoneForm";

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);

  const load = async () => {
    if (!id) return;
    const p = await getProject(id);
    setProject(p.data);
    const m = await getMilestonesForProject(id);
    setMilestones(m.data);
  };

  useEffect(() => { load(); }, [id]);

  const addMilestone = async (payload: Partial<Milestone>) => {
    if (!id) return;
    await createMilestone(id, payload);
    load();
  };

  const removeMilestone = async (mid: string) => {
    if (!confirm("Delete milestone?")) return;
    await deleteMilestone(mid);
    load();
  };

  return (
    <div className="container mt-4">
      <h3>Project Details</h3>
      {!project ? <div>Loading...</div> : (
        <>
          <h4>{project.title}</h4>
          <p>{project.summary}</p>

          <div className="row">
            <div className="col-md-6">
              <h5>Milestones</h5>
              <ul className="list-group mb-3">
                {milestones.map(m => (
                  <li className="list-group-item d-flex justify-content-between align-items-start" key={m.id}>
                    <div>{m.title}<div className="small text-muted">{m.description}</div></div>
                    <button className="btn btn-sm btn-danger" onClick={() => removeMilestone(m.id!)}>Delete</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-md-6">
              <h5>Add Milestone</h5>
              <MilestoneForm onSave={addMilestone} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectDetails;
