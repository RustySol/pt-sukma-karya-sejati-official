import { company } from "@/lib/company";

export function CountryChips({ heading }: { heading: string }) {
  return (
    <div>
      <h2 className="section-title-inline">{heading}</h2>
      <ul className="country-list">
        {company.countries.map((country) => (
          <li key={country.code} className="country-chip">
            <img
              src={`/images/flags/${country.code}.svg`}
              alt=""
              width={20}
              height={15}
              className="country-flag"
            />
            <span>{country.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
