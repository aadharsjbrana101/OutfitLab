import Container from "../layout/Container";

const steps = [
  {
    step: "1",
    title: "Add Your Clothes",
    text: "Upload your clothing items with category, colour, style, and season details.",
  },
  {
    step: "2",
    title: "Build Your Outfit",
    text: "Pick items from your wardrobe and choose the occasion and weather condition.",
  },
  {
    step: "3",
    title: "View Outfit Score",
    text: "Review your 10-point compatibility breakdown and stylist improvement tips.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-10 border-y border-white/10 bg-[#11131d]/60 py-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold tracking-wider text-purple-400">
            GET STARTED
          </p>
          <h2 className="text-3xl font-bold">How OutfitLab Works</h2>
        </div>
        <div className="grid gap-8 text-center md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step}>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-600 text-xl font-bold">
                {item.step}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
