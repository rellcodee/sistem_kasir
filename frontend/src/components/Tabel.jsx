export default function Table({ columns = [], children }) {
  return (
    <div className="overflow-auto bg-white rounded shadow">
      <table className="min-w-full divide-y">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((c) => (
              <th key={c} className="text-left px-4 py-2 text-sm font-medium text-gray-700">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {children}
        </tbody>
      </table>
    </div>
  );
}
