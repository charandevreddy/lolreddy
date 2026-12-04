import { createFileRoute, redirect } from "@tanstack/react-router";

// Old site linked to /Home; keep it working.
export const Route = createFileRoute("/home")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
