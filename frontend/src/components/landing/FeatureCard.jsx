export default function FeatureCard({ number, title, description }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#11131d] p-6 transition hover:border-purple-500/50">
      <p className="mb-4 text-3xl font-bold text-purple-400">{number}</p>
      <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
      <p className="leading-7 text-gray-400">{description}</p>
    </div>
  );
}
