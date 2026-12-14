"use client";

import { useContext } from "react";
import Image from "next/image";

import { title } from "@/components/primitives";
import UserContext from "@/context/UserDetailsContext";

const Skills = () => {
  const user = useContext(UserContext);
  const languages = user.languages ?? [];

  return (
    <section aria-label="Skills" className="flex flex-row items-center">
      <div className="w-full text-center">
        <h2 className={title({ class: "text-2xl" })}>Skills</h2>
        <ul className="text-center w-full flex justify-center gap-4 mt-5 flex-wrap list-none p-0">
          {languages.map((skill) => (
            <li
              key={skill.name}
              className="relative group bg-slate-100 p-1 rounded-xl"
            >
              <Image
                alt={skill.name}
                className="w-10 h-10 object-contain shadow-sm transition-transform transform"
                height={40}
                src={skill.image}
                width={40}
              />
              <span className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-sm px-2 py-1 rounded shadow-lg whitespace-nowrap">
                {skill.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
