export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#11131d] p-6 shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}
