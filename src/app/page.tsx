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
    id: "strattice",
    title: "Strattice",
    type: "Algorithmic trader",
    live: "https://strattice.in/",
    code: "https://github.com/SaranshBangar/strattice",
  },
  {
    id: "briefly",
    title: "Briefly",
    type: "Newsletter",
    live: "https://www.getbrief.info/",
    code: "https://github.com/SaranshBangar/briefly",
  },
  {
    id: "provely_dev",
    title: "provenly.dev",
    type: "Certification platform",
    live: "https://www.provenly.dev/",
    code: "https://github.com/SaranshBangar/provenly.dev",
  },
  {
    id: "stubby",
    title: "Stubby",
    type: "Dev tooling",
    live: "https://stubby.site/",
    code: "https://github.com/SaranshBangar/stubby",
  },
  {
    id: "one_to_many",
    title: "One-to-Many",
    type: "Content multiplication",
    live: "https://one-to-many-by-bangar.vercel.app/",
    code: "https://github.com/SaranshBangar/one-to-many",
  },
];

export default function Home() {
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-white px-5 py-12 text-[15px] text-neutral-900 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[650px]">
        <header id="top">
          <p className="mt-2 text-[0.78rem] text-neutral-500">Updated 15 Aug 2026</p>
        </header>

        <section className="mt-8 text-[0.94rem] leading-7 sm:text-[0.96rem]" aria-labelledby="bio-heading">
          <h2 id="bio-heading" className="sr-only">
            Bio
          </h2>
          <p className="mb-4">
            I’m Saransh Bangar, an Analyst at{" "}
            <a href="https://www.morganstanley.com/" className="underline decoration-dotted underline-offset-2">
              Morgan Stanley
            </a>
            , based in Bengaluru, Karnataka. Before that I built things at{" "}
            <a href="https://erino.io/" className="underline decoration-dotted underline-offset-2">
              Erino
            </a>{" "}
            and{" "}
            <a href="https://www.linkedin.com/company/fuelemy/" className="underline decoration-dotted underline-offset-2">
              Fuelemy
            </a>
            , and I still care most about pages that stay clear once the novelty wears off.
          </p>
          <p>
            I like the tension between speed and taste, shipping fast without losing the parts that make something feel considered. A few things I've
            built are below. If you want to talk product, frontend, or a page that should feel calmer than the average portfolio, find me on{" "}
            <a href="https://www.linkedin.com/in/saransh-bangar/" className="underline decoration-dotted underline-offset-2">
              LinkedIn
            </a>{" "}
            or by{" "}
            <a href="mailto:hello@saransh-bangar.xyz" className="underline decoration-dotted underline-offset-2">
              email
            </a>
            .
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
          <LiveClock city="Bengaluru, India" timeZone="Asia/Kolkata" />
        </footer>
      </div>
    </main>
  );
}
