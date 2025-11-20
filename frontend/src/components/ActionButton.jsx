export default function ActionButtons({ onEdit, onDelete }) {
  return (
    <div className="flex gap-2">
      <button
        onClick={onEdit}
        className="px-3 py-1 bg-yellow-400 text-white rounded text-sm"
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className="px-3 py-1 bg-red-500 text-white rounded text-sm"
      >
        Hapus
      </button>
    </div>
  );
}
