import React, { useState, useEffect } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  return (
    <div>
      <h2>Task List</h2>

      {tasks.map((t) => (
        <p key={t._id}>
          {t.title} | {t.status}
        </p>
      ))}
    </div>
  );
}