import { createFileRoute, redirect } from "@tanstack/react-router";

// Old site had a separate /Aboutme page; it now lives as a section on the home page.
export const Route = createFileRoute("/aboutme")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "about", statusCode: 301 });
  },
});
