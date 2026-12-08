import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    number: "01",
    title: "Digital Wardrobe",
    description:
      "Upload and organise your clothing items by category, colour, style, and season in one searchable collection.",
  },
  {
    number: "02",
    title: "Smart Outfit Builder",
    description:
      "Combine tops, bottoms, shoes, jackets, and accessories to experiment with everyday and formal looks.",
  },
  {
    number: "03",
    title: "Compatibility Analysis",
    description:
      "Receive an overall score out of 10 across colour, style, weather, occasion, and outfit completeness.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-10 py-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold tracking-wider text-purple-400">
            WHAT WE OFFER
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Everything Your Wardrobe Needs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            One place to organise your clothing and get intelligent outfit feedback.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.number} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
