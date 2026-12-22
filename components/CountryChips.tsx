import { company } from "@/lib/company";

export function CountryChips({
  heading,
  note,
}: {
  heading: string;
  note?: string;
}) {
  return (
    <div>
      <h2 className="section-title-inline">{heading}</h2>
      <ul className="country-list">
        {company.countries.map((country) => (
          <li key={country} className="country-chip">
            {country}
          </li>
        ))}
      </ul>
      {note ? <p className="muted-note">{note}</p> : null}
    </div>
  );
}
