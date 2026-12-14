import { useState } from "react";

export default function PasswordInput({ id, label, error, className = "", ...rest }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          {...rest}
          className={`w-full rounded-xl border bg-[#11131d] py-3 pl-4 pr-16 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-500 ${
            error ? "border-red-500/70" : "border-white/10"
          } ${className}`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400 hover:text-purple-300"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
