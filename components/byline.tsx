import Link from "next/link";
export default function Byline({
  date,
  updated,
}: {
  date: string;
  updated?: string;
}) {
  const format = (s: string) =>
    new Intl.DateTimeFormat("cs-CZ", {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(s));
  return (
    <p className="text-sm">
      <Link className="underline" href="/o-mne">
        Pavla Zimmermannová
      </Link>{" "}
      · <time dateTime={date}>{format(date)}</time>
      {updated && updated !== date && (
        <>
          {" "}
          · Aktualizováno <time dateTime={updated}>{format(updated)}</time>
        </>
      )}
    </p>
  );
}
