export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-5 transition-colors duration-300"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {children}
    </div>
  );
}