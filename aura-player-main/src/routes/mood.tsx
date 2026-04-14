import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/mood")({
  component: MoodRouteCompatibilityPage,
});

function MoodRouteCompatibilityPage() {
  const navigate = useNavigate();

  useEffect(() => {
    void navigate({ to: "/emotion" });
  }, [navigate]);

  return null;
}
