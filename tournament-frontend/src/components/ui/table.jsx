export function Table({ children, className }) {
  return <table className={`w-full border-collapse ${className || ""}`}>{children}</table>;
}

export function TableHeader({ children }) {
  return <thead className="bg-gray-100 text-left">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children }) {
  return <tr className="border-b hover:bg-gray-50">{children}</tr>;
}

export function TableHead({ children }) {
  return <th className="p-2 text-sm font-semibold">{children}</th>;
}

export function TableCell({ children }) {
  return <td className="p-2 text-sm">{children}</td>;
}
