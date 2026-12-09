export default function Alert({ type = "error", children }) {
  if (!children) return null;

  const styles =
    type === "success"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
      : type === "info"
      ? "border-purple-500/30 bg-purple-500/10 text-purple-200"
      : "border-red-500/30 bg-red-500/10 text-red-300";

  return (
    <div className={`mb-4 rounded-xl border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}
