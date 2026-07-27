const modules = [
  "Fleet Dashboard",
  "Vehicle Registry",
  "3D Digital Twin",
  "Spare Parts & Inventory",
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
        Digital Twin Operations Platform
      </p>
      <h1 className="max-w-4xl text-5xl font-black tracking-tight sm:text-7xl">
        ARMOR-X
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
        ระบบต้นแบบสำหรับบริหารรถเกราะ อะไหล่ คลัง และข้อมูลเชิงเทคนิคผ่านประสบการณ์ 3 มิติที่ตรวจสอบย้อนหลังได้
      </p>
      <section
        aria-label="MVP modules"
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {modules.map((module) => (
          <article
            key={module}
            className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-5"
          >
            <h2 className="font-semibold">{module}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">Workspace foundation ready.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
