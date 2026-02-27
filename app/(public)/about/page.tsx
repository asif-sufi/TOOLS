export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl space-y-8 px-6 py-12">
      <h1 className="text-4xl font-bold">About</h1>
      <p className="text-slate-600 dark:text-slate-300">
        Offensive security specialist focused on real-world web vulnerabilities, recon strategy, and resilient architecture.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-border p-5">
          <h2 className="text-xl font-semibold">Skill Stack</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
            <li>Web App Penetration Testing</li>
            <li>Bug Bounty Methodology</li>
            <li>Threat Modeling & Secure Design</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-border p-5">
          <h2 className="text-xl font-semibold">Timeline</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>2024 — Hall of Findings launched</li>
            <li>2023 — Multiple high-impact auth disclosures</li>
            <li>2022 — Full-time penetration testing practice</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
