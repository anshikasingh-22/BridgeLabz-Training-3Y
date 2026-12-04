
import React, { useState } from "react";

function StudentForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData?.name || "");
  const [section, setSection] = useState(initialData?.section || "");
  const [marks, setMarks] = useState(initialData?.marks ?? "");
  const [grade, setGrade] = useState(initialData?.grade || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      name,
      section,
      marks: Number(marks),
      grade
    });
  };

  return (
    <div>
      <h2>{initialData ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Section</label>
          <input
            type="text"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Marks</label>
          <input
            type="number"
            min="0"
            max="100"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Grade</label>
          <input
            type="text"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            required
          />
        </div>

        <button type="submit">Save Student</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
}

export default StudentForm;
