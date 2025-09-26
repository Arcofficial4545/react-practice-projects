import React, { useState } from "react";
import CountrySelect from "./components/Countryselect"; 
import HolidayList from "./components/HolidayList";

export default function App() {
  const [country, setCountry] = useState("NL"); 
  return (
    <div className="min-h-full">
      <header className="bg-white shadow">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight">Public Holidays</h1>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6">
        <section className="mb-6">
      
          <CountrySelect value={country} onChange={(v) => setCountry(v)} />
        </section>

        <section>
          {country && <HolidayList countryCode={country} />}
        </section>
      </main>
    </div>
  );
}
