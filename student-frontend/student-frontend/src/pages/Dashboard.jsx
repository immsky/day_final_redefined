import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import StudentCharts from "../components/StudentCharts";
import Pagination from "../components/Pagination";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function Dashboard({ onLogout, dark, setDark }) {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  // LOAD DATA
  const load = async () => {
    const res = await api.get("/Students");
    setStudents(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  // SEARCH
  let filtered = students.filter(s =>
    s.studentName.toLowerCase().includes(search.toLowerCase()) ||
    s.studentCollegeName.toLowerCase().includes(search.toLowerCase()) ||
    s.studentPlaceOfOrigin.toLowerCase().includes(search.toLowerCase())
  );

  // SORT
  if (sort === "name-asc")
    filtered.sort((a, b) =>
      a.studentName.localeCompare(b.studentName)
    );

  if (sort === "name-desc")
    filtered.sort((a, b) =>
      b.studentName.localeCompare(a.studentName)
    );

  if (sort === "cgpa-asc")
    filtered.sort((a, b) => a.studentCgpa - b.studentCgpa);

  if (sort === "cgpa-desc")
    filtered.sort((a, b) => b.studentCgpa - a.studentCgpa);

  // PAGINATION
  const paginated = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  // EXPORT EXCEL
  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filtered);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Students");
    const buffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([buffer]), "students.xlsx");
  };

  return (
    <>
      <Navbar
        onLogout={onLogout}
        dark={dark}
        setDark={setDark}
        onExport={exportExcel}
      />

      <div className="p-6 space-y-6">
        {/* KPI CARDS */}
        <StudentCharts students={filtered} />

        {/* SEARCH + SORT */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow flex gap-4">
          <input
            className="border p-2 rounded w-1/2"
            placeholder="Search by name, college, or place..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            className="border p-2 rounded"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
            <option value="cgpa-desc">CGPA High → Low</option>
            <option value="cgpa-asc">CGPA Low → High</option>
          </select>
        </div>

        {/* ADD STUDENT */}
        <StudentForm refresh={load} />

        {/* DATA TABLE */}
        <StudentTable students={paginated} refresh={load} />

        {/* PAGINATION */}
        <Pagination
          total={filtered.length}
          page={page}
          setPage={setPage}
        />
      </div>
    </>
  );
}
