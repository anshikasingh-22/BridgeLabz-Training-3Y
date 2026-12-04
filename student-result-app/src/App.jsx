
import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert("Unable to load students");
    }
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setMode("form");
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setMode("form");
  };

  const handleSave = async (student) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, student);
        alert("Student updated successfully");
      } else {
        await addStudent(student);
        alert("Student added successfully");
      }

      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      alert("Unable to save student");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this student?");

    if (confirmDelete) {
      try {
        await deleteStudent(id);
        alert("Student deleted successfully");
      } catch (error) {
        alert("Unable to delete student");
      }
    }
  };

  const handleView = (student) => {
    setSelectedStudent(student);
    setMode("details");
  };

  return (
    <div style={{ padding: "30px" }}>
      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={loadStudents}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
        />
      )}

      {mode === "form" && (
        <StudentForm
          key={selectedStudent?.id || "new"}
          initialData={selectedStudent}
          onSubmit={handleSave}
          onCancel={() => setMode("list")}
        />
      )}

      {mode === "details" && selectedStudent && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => setMode("list")}
        />
      )}
    </div>
  );
}

export default App;
