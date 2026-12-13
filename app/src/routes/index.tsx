import { createFileRoute } from "@tanstack/react-router";
import { CentroApp } from "@/components/centro-app";

export const Route = createFileRoute("/")({ component: CentroApp });
