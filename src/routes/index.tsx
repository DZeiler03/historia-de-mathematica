import { createFileRoute } from "@tanstack/react-router";
import { HistoriaApp } from "@/components/historia-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <HistoriaApp />;
}
