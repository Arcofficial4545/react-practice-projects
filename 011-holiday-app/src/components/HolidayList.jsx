import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPublicHolidays } from "../api/api";

const HolidayList = ({ countryCode }) => {
  const year = new Date().getFullYear();

  const {
    isLoading,
    isError,
    data,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["holidays", countryCode, year, "en"],
    queryFn: () => fetchPublicHolidays(countryCode, year),
    keepPreviousData: true,
  });

  const items = Array.isArray(data) ? data : [];
  const getName = (h) =>
    (Array.isArray(h.name) && h.name[0]?.text) || h.name || "Unnamed holiday";
  const getDate = (h) => h.startDate || h.date || "";

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <h2 className="text-lg font-semibold">
          Public Holidays in {countryCode} — {year}
        </h2>
        {isFetching && <span className="text-xs text-gray-500">(updating…)</span>}
        {isLoading && <span className="text-xs text-gray-500">(loading…)</span>}
        {isError && (
          <span className="text-xs text-red-600">
            {String(error?.message || error)}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-gray-600">No public holidays found.</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {items.map((h) => (
            <li key={`${getDate(h)}-${getName(h)}`} className="py-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <span className="font-medium">{getName(h)}</span>
                <span className="mt-1 text-sm text-gray-600 sm:mt-0">
                  {getDate(h)}
                </span>
              </div>
              {h.type && (
                <p className="mt-0.5 text-xs text-gray-500">{h.type}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HolidayList;
