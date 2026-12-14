import Button from "../ui/Button";

export default function ClothingCard({ item, canManage, onEdit, onDelete }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11131d] p-5 transition hover:border-purple-500/40">
      <div>
        <div className="mb-4 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#09090f]">
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="text-center">
              <span className="inline-block rounded-lg bg-purple-600/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300">
                {item.category}
              </span>
              <p className="mt-2 text-xs text-gray-500">{item.color}</p>
            </div>
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-white">{item.name}</h3>
          <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-gray-300">
            {item.category}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-gray-400">
          {item.color} · {item.style} · {item.season}
        </p>

        {item.description && (
          <p className="mt-2 line-clamp-2 text-xs text-gray-500">
            {item.description}
          </p>
        )}
      </div>

      {canManage && (
        <div className="mt-4 flex gap-2 border-t border-white/10 pt-4">
          <Button
            variant="outline"
            className="flex-1 py-2 text-xs"
            onClick={() => onEdit(item)}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            className="flex-1 py-2 text-xs"
            onClick={() => onDelete(item)}
          >
            Delete
          </Button>
        </div>
      )}
    </div>
  );
}
