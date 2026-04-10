import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const STUDENT_ID = "23WH1A0508";
const LAB_ID = "FSDLAB2";

function Home() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    setTasks([
      { _id: 1, title: "Task 1", description: "Do lab", status: "pending" },
      { _id: 2, title: "Task 2", description: "Submit assignment", status: "completed" }
    ]);
  }, []);

  return (
    <div>
      <h1>Stack Track Lab</h1>
      <p>Student ID: {STUDENT_ID}</p>
      <p>Lab ID: {LAB_ID}</p>

      <h2>Task List</h2>

      {tasks.map((t) => (
        <div key={t._id}>
          <p>
            {t.title} | {t.status}
          </p>

          {}
          <button onClick={() => navigate(`/edit-task/${t._id}`)}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;