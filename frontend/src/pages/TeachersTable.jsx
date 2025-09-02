import React, { useEffect, useState } from "react";
import API from "../api";

export default function TeachersTable() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    API.get("/teachers")
      .then((res) => setTeachers(res.data))
      .catch(() => alert("Auth error"));
  }, []);

  return (
    <div className="table-container">
      <h2 className="table-title">Teachers</h2>
      <table className="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User_Id</th>
            <th>University</th>
            <th>Gender</th>
            <th>Year Joined</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.user_id}</td>
              <td>{t.university_name}</td>
              <td>{t.gender}</td>
              <td>{t.year_joined}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
