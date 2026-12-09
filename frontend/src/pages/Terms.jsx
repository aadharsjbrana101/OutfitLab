import Container from "../components/layout/Container";

const sections = [
  {
    title: "1. Introduction",
    body: "Welcome to OutfitLab. These Terms and Conditions govern your access to and use of the OutfitLab Smart Wardrobe and Outfit Recommendation platform.",
  },
  {
    title: "2. User Accounts",
    body: "You are responsible for providing accurate registration details and keeping your login credentials secure. Never share your password with others.",
  },
  {
    title: "3. Wardrobe & Content",
    body: "You retain ownership of the clothing items and images you add to your digital wardrobe and agree to upload only lawful content.",
  },
  {
    title: "4. Recommendations",
    body: "Outfit compatibility scores and styling tips are advisory tools based on colour, style, weather, occasion, and completeness attributes.",
  },
  {
    title: "5. Privacy & Security",
    body: "Authentication uses encrypted passwords and secure HTTP-only cookies. Do not store sensitive personal documents inside clothing descriptions.",
  },
  {
    title: "6. Updates & Contact",
    body: "OutfitLab may revise these terms as new features roll out. Questions may be directed to support@outfitlab.com.",
  },
];

export default function Terms() {
  return (
    <section className="py-16">
      <Container className="max-w-4xl">
        <h1 className="mb-3 text-4xl font-bold">
          Terms and <span className="text-purple-500">Conditions</span>
        </h1>
        <p className="mb-10 text-sm text-gray-400">Last updated: December 2026</p>
        <div className="space-y-8 leading-7 text-gray-300">
          {sections.map((section) => (
            <div key={section.title} className="rounded-2xl border border-white/10 bg-[#11131d] p-6">
              <h2 className="mb-2 text-xl font-semibold text-white">{section.title}</h2>
              <p className="text-sm text-gray-300">{section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
