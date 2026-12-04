import { createFileRoute } from "@tanstack/react-router";
import Timeline from "@/components/Timeline";
import { SocialsSentence } from "@/components/Socials";

export const Route = createFileRoute("/aboutme")({
  head: () => ({
    meta: [
      { title: "About Me — Charan Dev Reddy" },
      { name: "description", content: "About Charan Dev Reddy: student, frontend developer and cybersecurity enthusiast, with a timeline of milestones." },
      { property: "og:title", content: "About Me — Charan Dev Reddy" },
      { property: "og:description", content: "Background and timeline of Charan Dev Reddy." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutMe,
});

function AboutMe() {
  return (
    <div className="flex flex-col justify-center items-start max-w-2xl mx-auto mb-8 py-20">
      <div>
        <h1 className="font-bold text-5xl pb-5">About Me 👤</h1>
        <p className="text-base pt-5">
          Hello! I'm Charan Dev Reddy, a pre-final year student and developer. I'm very passionate about building
          projects and software that make a difference in our lives, simplifying processes. I am currently seeking
          internship opportunities as a front-end web developer.
        </p>
        <p className="text-base pt-5">
          I spent my formative years in Hyderabad and completed my schooling at Shantiniketan vidyalaya. Currently, I
          am pursuing my B.E. in the Computer Science and Engineering with a specialization in cybersecurity at
          Sathyabama University in Chennai.
        </p>
        <SocialsSentence />
      </div>
      <Timeline />
    </div>
  );
}
