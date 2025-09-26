import React, { useState } from "react";
import { Chart } from "react-google-charts";

const months  = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseDate(s) {
  if (s.includes("-")) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(s);
}

function amount(n) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function dateformatchanger(s) {
  const d = parseDate(s);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = d.getFullYear();
  return `${dd}/${mm}/${yy}`;
}

export default function BudgetDashboard({ transactions }) {
  let latest = null;
  for (const t of transactions) {
    const d = parseDate(t.date);
    if (!latest || d > latest) {
      latest = d;
    }
  }


  const [year, setYear] = useState(latest.getFullYear());
  const [month, setMonth] = useState(latest.getMonth());
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const tomonthtransction = transactions.filter((t) => {
    const d = parseDate(t.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const sorted = [...tomonthtransction].sort(
    (a, b) => parseDate(b.date) - parseDate(a.date)
  );
  const total = sorted.reduce((s, t) => s + Number(t.amount || 0), 0);

  const start = (page - 1) * pageSize;
  const pageItems = sorted.slice(start, start + pageSize);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  const cata = {};
  for (const t of tomonthtransction) {
    if (!cata[t.category]) {
      cata[t.category] = 0;
    }
    cata[t.category] += Number(t.amount || 0);
  }

  let chartData = [["Category", "Amount"]];
  for (const category in cata) {
    chartData.push([category, cata[category]]);
  }

  if (chartData.length === 1) {
    chartData.push(["No Data", 1]);
  }
  function prevMonth() {
    const m = month === 0 ? 11 : month - 1;
    const y = month === 0 ? year - 1 : year;
    setMonth(m);
    setYear(y);
    setPage(1);
  }

  function nextMonth() {
    const m = month === 11 ? 0 : month + 1;
    const y = month === 11 ? year + 1 : year;
    setMonth(m);
    setYear(y);
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-violet-50 p-5 font-[Inter]">
      <div className="text-center mb-3">
        <button onClick={prevMonth} className="mr-3 px-2 py-1 rounded">
          {"<<"}
        </button>
        <strong className="text-2xl text-blue-700">
          {months[month]} {year}
        </strong>
        <button onClick={nextMonth} className="ml-3 px-2 py-1 rounded">
          {">>"}
        </button>
      </div>

      {/* total spent */}
      <div
        className={`text-center bg-white rounded-2xl p-4 shadow-mdtext-center font-semibold mb-4`}
      >
        Total Spent This Month {amount(total)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <div className="font-semibold mb-2">Expenses by Category</div>
          <Chart
            chartType="PieChart"
            width="100%"
            height="280px"
            data={chartData}
            options={{ legend: { position: "right" } }}
          />
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-md">
          <div className="font-semibold mb-2">Transactions This Month</div>

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left p-2">Payee</th>
                <th className="text-left p-2">Date</th>
                <th className="text-left p-2">Amount</th>
                <th className="text-left p-2">Category</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((t, i) => (
                <tr key={i} className="border-t border-gray-200">
                  <td className="p-2">{t.payee}</td>
                  <td className="p-2">{dateformatchanger(t.date)}</td>
                  <td className="p-2">{amount(t.amount)}</td>
                  <td className="p-2">{t.category}</td>
                </tr>
              ))}

              {pageItems.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-3 text-center text-gray-500">
                    No transactions
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="mt-2 flex flex-wrap gap-2">
            {(() => {
              let buttons = [];
              for (let n = 1; n <= totalPages; n++) {
                let isActive = n === page;
                buttons.push(
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={
                      "px-2 py-1 rounded border text-sm " +
                      (isActive
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-white text-gray-900 border-gray-300")
                    }
                  >
                    {n}
                  </button>
                );
              }
              return buttons;
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
