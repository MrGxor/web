export function Card({ children, className }) {
  return <div className={`rounded-xl border p-4 shadow ${className || ""}`}>{children}</div>;
}

export function CardHeader({ children }) {
  return <div className="mb-2 border-b pb-2 font-bold">{children}</div>;
}

export function CardTitle({ children }) {
  return <h2 className="text-lg font-semibold">{children}</h2>;
}

export function CardContent({ children }) {
  return <div>{children}</div>;
}
