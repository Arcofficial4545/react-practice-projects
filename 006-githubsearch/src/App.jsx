import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Githubsearch from "./components/githubserch";

const qc = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <Githubsearch />
    </QueryClientProvider>
  );
}
