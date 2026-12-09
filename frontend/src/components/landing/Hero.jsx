import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-700/20 blur-[120px]" />
      <Container className="relative z-10 text-center">
        <p className="mb-6 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm text-purple-300">
          Your wardrobe, reimagined
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight text-white md:text-7xl">
          Experiment. Match.
          <span className="block text-purple-500">Discover Your Style.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
          Organise your clothes digitally, build outfit combinations, and evaluate
          colour, style, weather, and occasion compatibility with OutfitLab.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button as={Link} to="/register" className="w-full sm:w-auto">
            Build Your Wardrobe →
          </Button>
          <Button as="a" href="#features" variant="outline" className="w-full sm:w-auto">
            Explore Features
          </Button>
        </div>

        <div className="mx-auto mt-20 max-w-4xl rounded-2xl border border-white/10 bg-[#11131d] p-5 text-left shadow-2xl md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs tracking-wider text-gray-400">YOUR PERSONAL SPACE</p>
              <h2 className="mt-1 text-2xl font-semibold">My Wardrobe</h2>
            </div>
            <span className="rounded-full bg-purple-500/15 px-4 py-1.5 text-sm text-purple-300">
              OutfitLab
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { code: "TOP", name: "Black T-Shirt", meta: "Casual · Summer" },
              { code: "BTM", name: "Blue Jeans", meta: "Casual · All-Season" },
              { code: "SHOE", name: "White Sneakers", meta: "Casual · All-Season" },
              { code: "JKT", name: "Denim Jacket", meta: "Layered · Mild" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-white/10 bg-[#09090f] p-4 text-center"
              >
                <span className="inline-block rounded-lg bg-purple-600/20 px-3 py-1 text-xs font-bold text-purple-300">
                  {item.code}
                </span>
                <p className="mt-3 font-medium text-white">{item.name}</p>
                <p className="mt-1 text-xs text-gray-400">{item.meta}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-sm text-gray-500">
            A smart digital preview of your organised wardrobe collection
          </p>
        </div>
      </Container>
    </section>
  );
}
