import Container from "../layout/Container";

export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="flex min-h-[78vh] items-center justify-center py-14">
      <Container className="max-w-md">
        <div className="rounded-2xl border border-white/10 bg-[#11131d] p-8 shadow-2xl">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6a2 2 0 1 1 2 2c0 .7-.4 1.2-1 1.6L12 10.5m0 0L4.5 16a1.5 1.5 0 0 0 .9 2.7h13.2a1.5 1.5 0 0 0 .9-2.7L12 10.5Z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">{title}</h1>
            <p className="mt-2 text-sm text-gray-400">{subtitle}</p>
          </div>
          {children}
        </div>
      </Container>
    </div>
  );
}
