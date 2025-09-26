import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCountries } from "../api/api";

const CountrySelect = ({ value, onChange }) => {
  const { isLoading, isError, data, error } = useQuery({
    queryKey: ["countries", "en"],
    queryFn: fetchCountries,
  });

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {isError && <p>Error: {error.message}</p>}
      {data && (
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {data.map((c) => (
            <option key={c.isoCode} value={c.isoCode}>
              {c.name?.find((n) => n.language === "EN")?.text ?? c.isoCode}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default CountrySelect;
