import React from "react";

export default function EditTask() {
  return (
    <div>
      <h2>Edit Task</h2>
      <input placeholder="Title" />
      <input placeholder="Description" />
      <select>
        <option>Pending</option>
        <option>Completed</option>
      </select>
      <button>Update</button>
    </div>
  );
}