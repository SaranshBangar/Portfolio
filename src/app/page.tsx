"use client";

import LiveClock from "@/components/live-clock";
import { useState } from "react";

type Project = {
  id: string;
  title: string;
  type: string;
  live?: string;
  code: string;
};

const projects: Project[] = [
  {
    id: "project-1",
    title: "CloudSRM",
    type: "Cloud storage",
    live: "https://cloud-srm.vercel.app/",
    code: "https://github.com/SaranshBangar/CloudSRM",
  },
  {
    id: "project-2",
    title: "IdeaClinic",
    type: "Forum platform",
    live: "https://ideaclinic-forum.vercel.app/",
    code: "https://github.com/founder-srm/ideaclinic_forum",
  },
  {
    id: "project-3",
    title: "Course-GPT",
    type: "AI tooling",
    live: "https://kalvium-course-gpt.vercel.app/",
    code: "https://github.com/SaranshBangar/course-gpt",
  },
  {
    id: "project-4",
    title: "GPU Dash",
    type: "Systems dashboard",
    code: "https://github.com/Tom-Dick-Harry/gpu-dash-tdh",
  },
  {
    id: "project-5",
    title: "ZipIt",
    type: "Gov-tech",
    code: "https://github.com/SaranshBangar/PMSSS-Student-Website",
  },
  {
    id: "project-6",
    title: "CarHub",
    type: "Marketplace UI",
    live: "https://car-rental-saransh-bangar.vercel.app/",
    code: "https://github.com/SaranshBangar/Car_Rental_NextJS",
  },
];

export default function Home() {
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-white px-5 py-12 text-[15px] text-neutral-900 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[650px]">
        <header id="top">
          <p className="mt-2 text-[0.78rem] text-neutral-500">Updated 14 Aug 2026</p>
        </header>

        <section className="mt-8 text-[0.94rem] leading-7 sm:text-[0.96rem]" aria-labelledby="bio-heading">
          <h2 id="bio-heading" className="sr-only">
            Bio
          </h2>
          <p className="mb-4">
            I’m Saransh Bangar, a product-minded builder based in Bengaluru, Karnataka. I’ve spent time shipping work at{" "}
            <a href="https://www.morganstanley.com/">Morgan Stanley</a>, <a href="https://erino.io/">Erino</a>, and{" "}
            <a href="https://www.linkedin.com/company/fuelemy/">Fuelemy</a>, and I still care most about pages that stay clear once the novelty wears
            off.
          </p>
          <p className="mb-4">
            A lot of my best energy goes into small, useful projects like <a href="https://cloud-srm.vercel.app/">CloudSRM</a>,{" "}
            <a href="https://ideaclinic-forum.vercel.app/">IdeaClinic</a>, and <a href="https://kalvium-course-gpt.vercel.app/">Course-GPT</a>. I like
            the tension between speed and taste, and I’m usually happiest when someone like{" "}
            <a href="https://www.linkedin.com/in/gayathri-shankaran-79560b151/">Gayathri S</a> or{" "}
            <a href="https://www.linkedin.com/in/akansha-srivastava/">Akansha Srivastava</a> can look at the result and immediately understand what it
            does.
          </p>
          <p>
            When I’m not building, I’m usually sharing notes on <a href="https://x.com/SaranshBangar">X</a>,{" "}
            <a href="https://instagram.com/saranshbangar">Instagram</a>, or by <a href="mailto:hello@saransh-bangar.xyz">email</a>; those are the
            easiest ways to reach me if you want to talk product, frontend, or a page that should feel calmer than the average portfolio.
          </p>
        </section>

        <section className="mt-10 border-t border-neutral-200 pt-6" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-neutral-700">
            Projects
          </h2>

          <table className="w-full border-collapse text-[0.87rem] leading-6 sm:text-[0.89rem]">
            <thead className="sr-only">
              <tr>
                <th>Project</th>
                <th>Type</th>
                <th>Links</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => {
                const isDimmed = hoveredProjectId !== null && hoveredProjectId !== project.id;

                return (
                  <tr
                    key={project.id}
                    className={["border-0 transition-opacity duration-150", isDimmed ? "opacity-30" : "opacity-100"].join(" ")}
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onMouseLeave={() => setHoveredProjectId(null)}
                  >
                    <td className="py-2 pr-4 align-top font-medium text-neutral-900">{project.title}</td>
                    <td className="py-2 pr-4 align-top text-neutral-500">{project.type}</td>
                    <td className="py-2 align-top whitespace-nowrap text-right">
                      {project.live ? (
                        <a className="ml-3" href={project.live}>
                          Live
                        </a>
                      ) : null}
                      {project.code ? (
                        <a className="ml-3" href={project.code}>
                          Code
                        </a>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <footer className="mt-10 border-t border-neutral-200 pt-4">
          <LiveClock city="Bengaluru, Karnataka" timeZone="Asia/Kolkata" />
        </footer>
      </div>
    </main>
  );
}
