"use client";

import { useContext } from "react";
import { FaGithub } from "react-icons/fa";
import { Divider } from "@heroui/divider";
import Image from "next/image";

import UserContext from "@/context/UserDetailsContext";

import IconWrapper from "./icons/IconWrapper";

const Projects = () => {
  const user = useContext(UserContext);
  const projects = user.projects ?? [];

  return (
    <section aria-label="Projects">
      <div>
        {projects.map((project) => (
          <article
            key={project.name}
            className="mb-6 sm:mb-8 p-4 sm:p-6 bg-gray-900 border border-gray-800 rounded-lg shadow-sm hover:shadow-none transition-shadow shadow-slate-600 duration-100"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              {project.name}
            </h3>
            <Divider className="bg-slate-800 my-3" />
            <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6 mt-4">
              <div className="mt-4 md:mt-0 flex flex-col justify-center flex-grow">
                <div className="flex flex-wrap items-center mb-2 space-x-4">
                  {project.link && (
                    <a
                      className="text-gray-300 hover:underline text-sm hover:text-blue-500"
                      href={project.link}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {project.link.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                  {project.git && (
                    <a
                      aria-label={`${project.name} on GitHub`}
                      className="text-gray-300 cursor-pointer flex items-center hover:scale-110 text-2xl hover:text-blue-500"
                      href={project.git}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <IconWrapper icon={FaGithub} />
                    </a>
                  )}
                </div>
                <p className="text-white mt-2 text-sm sm:text-base">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs sm:text-sm font-medium bg-blue-100 text-blue-800 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {project.image && (
                <div className="flex-shrink-0">
                  <Image
                    unoptimized
                    alt={`${project.name} project screenshot`}
                    className="w-full md:w-64 h-auto rounded-lg shadow-md border-gray-800 border"
                    height={192}
                    src={project.image}
                    width={256}
                  />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
