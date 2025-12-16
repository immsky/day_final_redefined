export default function StudentCharts({ students }) {
  const avg =
    students.reduce((a, b) => a + b.studentCgpa, 0) /
    (students.length || 1);

  const top =
    students.sort((a, b) => b.studentCgpa - a.studentCgpa)[0];

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <p className="text-gray-500">Total Students</p>
        <h2 className="text-3xl font-bold">{students.length}</h2>
      </div>

      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <p className="text-gray-500">Average CGPA</p>
        <h2 className="text-3xl font-bold">{avg.toFixed(2)}</h2>
      </div>

      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <p className="text-gray-500">Top Performer</p>
        <h2 className="text-lg font-semibold">
          {top ? top.studentName : "—"}
        </h2>
        <p className="text-sm text-gray-400">
          CGPA: {top?.studentCgpa ?? "-"}
        </p>
      </div>
    </div>
  );
}
