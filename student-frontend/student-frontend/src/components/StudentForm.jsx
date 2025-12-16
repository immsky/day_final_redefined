import { useState } from "react";
import api from "../api/axios";

export default function StudentForm({ refresh }) {
  const [form, setForm] = useState({
    studentName: "",
    studentBloodGroup: "",
    studentPlaceOfOrigin: "",
    studentCollegeName: "",
    studentBirthDate: "",
    student12thPercentage: "",
    studentCgpa: ""
  });

  const submit = async () => {
    await api.post("/Students", form);
    setForm({
      studentName: "",
      studentBloodGroup: "",
      studentPlaceOfOrigin: "",
      studentCollegeName: "",
      studentBirthDate: "",
      student12thPercentage: "",
      studentCgpa: ""
    });
    refresh();
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">➕ Add Student</h2>

      <div className="grid grid-cols-3 gap-4">
        {[
          ["studentName", "Name"],
          ["studentBloodGroup", "Blood Group"],
          ["studentPlaceOfOrigin", "Place"],
          ["studentCollegeName", "College"],
        ].map(([key, label]) => (
          <input
            key={key}
            className="border p-2 rounded"
            placeholder={label}
            value={form[key]}
            onChange={e => setForm({ ...form, [key]: e.target.value })}
          />
        ))}

        <input
          type="date"
          className="border p-2 rounded"
          value={form.studentBirthDate}
          onChange={e => setForm({ ...form, studentBirthDate: e.target.value })}
        />

        <input
          className="border p-2 rounded"
          placeholder="12th %"
          value={form.student12thPercentage}
          onChange={e => setForm({ ...form, student12thPercentage: e.target.value })}
        />

        <input
          className="border p-2 rounded"
          placeholder="CGPA"
          value={form.studentCgpa}
          onChange={e => setForm({ ...form, studentCgpa: e.target.value })}
        />
      </div>

      <button
        onClick={submit}
        className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded transition"
      >
        Add Student
      </button>
    </div>
  );
}
