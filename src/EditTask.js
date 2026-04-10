import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: ""
  });

  useEffect(() => {
    const dummy = {
      1: { title: "Task 1", description: "Do lab", status: "pending" },
      2: { title: "Task 2", description: "Submit", status: "completed" }
    };

    setTask(dummy[id]);
  }, [id]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Task Updated ");
    navigate("/");
  };

  return (
    <div>
      <h2>Edit Task</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" value={task.title} onChange={handleChange} />
        <input name="description" value={task.description} onChange={handleChange} />

        <select name="status" value={task.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button type="submit">Update</button>
      </form>
    </div>
  );
}