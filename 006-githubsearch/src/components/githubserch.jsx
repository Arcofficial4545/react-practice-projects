import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

export default function Githubsearch() {
  const [q, setQ] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [sortBy, setSortBy] = useState("best-match");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const { data, isFetching, error } = useQuery({
    queryKey: ["repos", q, perPage, sortBy, order, page],
    queryFn: async () => {
      const p = new URLSearchParams();
      p.set("q", q || "react");
      p.set("per_page", String(perPage));
      p.set("page", String(page));
      if (sortBy !== "best-match")
        p.set("sort", sortBy === "most-updated" ? "updated" : "stars");
      p.set("order", order);
      const res = await fetch(
        `https://api.github.com/search/repositories?${p.toString()}`
      );
      if (!res.ok) throw new Error("Request failed");
      return res.json();
    },
    keepPreviousData: true,
    enabled: !!q.trim(),
  });

  const total = data?.total_count || 0;
  const totalPages = Math.max(1, Math.min(100, Math.ceil(total / perPage))); //BCZZ GITHUB LIMT IS HANDLIGN 100 PAG

  function submit(e) {
    e.preventDefault();
    setPage(1);
  }

  return (
    <div className="font-sans p-6 max-w-4xl mx-auto">
      <h1 className="text-5xl font-extrabold mb-6 text-center">
        Github Repository Search
      </h1>

      <form
        onSubmit={submit}
        className="flex gap-3 flex-wrap mb-5 justify-center"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type repository name..."
          className="px-3 py-2 border border-gray-300 rounded w-full sm:w-[640px]"
        />
        <button
          type="submit"
          className=" px-4 py-2 border border-gray-300 bg-gray-100 rounded cursor-pointer"
        >
          Search
        </button>
      </form>

      <div className="flex gap-4 flex-wrap mb-4 text-sm justify-center">
        <label className="flex gap-2 items-center">
          Items per page
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
            className="px-2 py-1 border rounded"
          >
            {[10, 20, 30].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="flex gap-2 items-center">
          Sort by
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="px-2 py-1 border rounded"
          >
            <option value="best-match">Best match</option>
            <option value="stars">Stars</option>
            <option value="most-updated">Most updated</option>
          </select>
        </label>
        <label className="flex gap-2 items-center">
          Order
          <select
            value={order}
            onChange={(e) => {
              setOrder(e.target.value);
              setPage(1);
            }}
            className="px-2 py-1 border rounded"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>

      <div className="flex items-center gap-3 mb-4 justify-center">
        <button
          disabled={page <= 1 || isFetching}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="text-sm">
          Page {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages || isFetching}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {isFetching && (
        <div className="text-center text-gray-500">Loading...</div>
      )}
      {error && (
        <div className="text-center text-red-600">
          Something went wrong. Try again later.
        </div>
      )}

      <div className="grid gap-4">
        {data?.items?.map((r) => (
          <a
            key={r.id}
            href={r.html_url}
            target="_blank"
            className="block no-underline text-inherit"
          >
            <div className="border border-gray-200 rounded-xl p-4 hover:shadow transition">
              <div className="text-lg font-semibold text-blue-600 break-words">
                {r.full_name}
              </div>
              <div className="mt-1 text-gray-700">
                {r.description || "No description"}
              </div>
              <div className="mt-2 text-sm text-gray-500">
                {r.stargazers_count} stars · Updated on{" "}
                {new Date(r.updated_at).toLocaleDateString()}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}





























//type of  url want to create https://api.github.com/search/repositories?q=v&per_page=10&page=1&order=asc
//Each .set() stores: parameter name + parameter value
// .toString() converts everything to: q=react&per_page=10&page=1
// This gets added to the URL after the ?
