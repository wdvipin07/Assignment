import React, { useEffect, useState } from "react";
import API from "../api";
export default function UsersTable() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/users")
      .then((res) => setUsers(res.data))
      .catch(() => alert("Auth error"));
  }, []);

  return (
    <div className="table-container">
      <h2 className="table-title">Users</h2>
      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>
                {u.first_name} {u.last_name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
