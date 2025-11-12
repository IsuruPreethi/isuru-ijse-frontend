import React, { useEffect, useState } from "react";
import { getUsers, createUser, deleteUser } from "../api/usersService";
import { User } from "../types/types";

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const load = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser({ email, name, password });
    setEmail(""); setName(""); setPassword("");
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete user?")) return;
    await deleteUser(id);
    load();
  };

  return (
    <div className="container mt-4">
      <h3>Admin - Users</h3>

      <div className="row">
        <div className="col-md-5">
          <h5>Create User</h5>
          <form onSubmit={submit}>
            <input className="form-control mb-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input className="form-control mb-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input className="form-control mb-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button className="btn btn-primary">Create</button>
          </form>
        </div>

        <div className="col-md-7">
          <h5>Existing Users</h5>
          <ul className="list-group">
            {users.map(u => (
              <li className="list-group-item d-flex justify-content-between align-items-center" key={u.id}>
                <div>{u.name} <div className="small text-muted">{u.email}</div></div>
                <button className="btn btn-sm btn-danger" onClick={() => remove(u.id!)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
