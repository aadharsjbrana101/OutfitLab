export default function Input({
  id,
  label,
  error,
  className = "",
  ...rest
}) {
  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        {...rest}
        className={`w-full rounded-xl border bg-[#11131d] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-500 ${
          error ? "border-red-500/70" : "border-white/10"
        } ${className}`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
