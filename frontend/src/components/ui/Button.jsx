export default function Button({
  as: Component = "button",
  children,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  ...rest
}) {
  const styles =
    variant === "outline"
      ? "border border-purple-500/60 text-purple-300 hover:bg-purple-600/20 hover:border-purple-400"
      : variant === "ghost"
      ? "text-gray-300 hover:bg-white/5 hover:text-white"
      : variant === "danger"
      ? "bg-red-600/90 text-white hover:bg-red-600"
      : "bg-purple-600 text-white hover:bg-purple-500 shadow-lg shadow-purple-600/20";

  const props = Component === "button" ? { type, disabled, ...rest } : rest;

  return (
    <Component
      {...props}
      className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </Component>
  );
}
