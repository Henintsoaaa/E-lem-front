import type { JsonValue } from "@/features/learning/api/learning.api";

function labelFor(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/^./, (letter) => letter.toLocaleUpperCase("fr"));
}

export function JsonContent({ value }: { value: JsonValue }) {
  if (value === null) return null;
  if (typeof value === "boolean") return <span>{value ? "Oui" : "Non"}</span>;
  if (typeof value === "string" || typeof value === "number") {
    return <span className="whitespace-pre-wrap">{String(value)}</span>;
  }

  if (Array.isArray(value)) {
    return (
      <ul className="grid gap-2 pl-5">
        {value.map((item, index) => (
          <li key={index} className="list-disc">
            <JsonContent value={item} />
          </li>
        ))}
      </ul>
    );
  }

  const entries = Object.entries(value);
  if (entries.length === 1 && ["fr", "en", "mg"].includes(entries[0][0])) {
    return <JsonContent value={entries[0][1]} />;
  }

  return (
    <dl className="grid gap-3">
      {entries.map(([key, item]) => (
        <div key={key} className="grid gap-1">
          <dt className="text-sm font-medium text-foreground">{labelFor(key)}</dt>
          <dd className="pl-1 text-sm leading-6 text-muted-foreground">
            <JsonContent value={item} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
