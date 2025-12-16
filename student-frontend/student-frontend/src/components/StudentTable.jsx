import { useState } from "react";
import api from "../api/axios";

export default function StudentTable({ students, refresh }) {
  const [edit, setEdit] = useState(null);

  const del = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await api.delete(`/Students/${id}`);
    refresh();
  };

  const save = async () => {
    await api.put(`/Students/${edit.id}`, edit);
    setEdit(null);
    refresh();
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-700 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">DOB</th>
              <th className="p-3">Blood</th>
              <th className="p-3">Origin</th>
              <th className="p-3">College</th>
              <th className="p-3">12th %</th>
              <th className="p-3">CGPA</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr
                key={s.id}
                className="border-t hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="p-3">{s.studentName}</td>
                <td className="p-3">
                  {new Date(s.studentBirthDate).toLocaleDateString()}
                </td>
                <td className="p-3">{s.studentBloodGroup}</td>
                <td className="p-3">{s.studentPlaceOfOrigin}</td>
                <td className="p-3">{s.studentCollegeName}</td>
                <td className="p-3">{s.student12thPercentage}</td>
                <td className="p-3 font-semibold">{s.studentCgpa}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => setEdit({ ...s })}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => del(s.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {edit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-[420px]">
            <h2 className="text-lg font-bold mb-4">Edit Student</h2>

            {["studentName","studentCollegeName","studentCgpa"].map(k => (
              <input
                key={k}
                className="border p-2 w-full mb-3"
                value={edit[k]}
                onChange={(e) =>
                  setEdit({ ...edit, [k]: e.target.value })
                }
              />
            ))}

            <div className="flex justify-end gap-3">
              <button onClick={() => setEdit(null)}>Cancel</button>
              <button
                onClick={save}
                className="bg-indigo-600 text-white px-4 py-1 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
