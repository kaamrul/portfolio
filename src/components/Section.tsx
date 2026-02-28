export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-14">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex flex-col gap-2">
          <h2
            className="text-2xl font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {title}
          </h2>

          {subtitle ? (
            <p
              className="text-sm leading-6"
              style={{ color: "var(--muted)" }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}