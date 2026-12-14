"use client";

import { useState, useEffect, useContext } from "react";
import { FaGithub, FaEnvelope, FaLinkedinIn, FaDiscord } from "react-icons/fa";
import { Tooltip } from "@heroui/tooltip";

import UserContext from "@/context/UserDetailsContext";
import { title } from "@/components/primitives";
import IconWrapper from "@/components/icons/IconWrapper";

const typingDelayMs = 120;
const imageStyles =
  "p-3 rounded-full bg-gray-900 hover:bg-gray-700 transition-colors duration-300";
const iconStyles = "text-2xl";

const Header = () => {
  const [name, setName] = useState("");
  const [cursor, setCursor] = useState("_");
  const [skills, setSkills] = useState("");

  const user = useContext(UserContext);
  const fullName = user.name ?? "Umar Sheik";

  useEffect(() => {
    const typingEffect = async () => {
      if (!skills && user.skills?.length) {
        let skill = "";

        setSkills("");
        for (let i = 0; i < user.skills.length; i++) {
          let str = i > 0 ? " | " : "";

          str += user.skills[i];
          skill += str;
        }
        setSkills(skill);
      }

      for (let i = 0; i < fullName.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, typingDelayMs));
        setName(fullName.slice(0, i + 1));
        setCursor(i !== fullName.length - 1 ? "|" : "");
      }
    };

    if (fullName) {
      typingEffect();
    }
  }, [fullName, skills, user.skills]);

  return (
    <header className="flex flex-row items-center">
      <div className="w-full text-center p-0">
        <h1 className={title({ class: "text-3xl" })}>
          <span>{`Hi I'm`}&nbsp;</span>
          <span className="sr-only">{fullName}</span>
          <span
            aria-hidden="true"
            className={title({ color: "violet", class: "text-3xl" })}
          >
            {name}
            {cursor}
          </span>
        </h1>
        <br />
        <div className="flex items-center justify-center space-x-2 mt-1">
          <p className="text-xl">{user.role}</p>
          <span aria-hidden="true" className="text-xl">
            |
          </span>
          {user.links?.resume && (
            <a
              className="text-xl cursor-pointer hover:underline hover:text-blue-700"
              href={user.links.resume}
              rel="noopener noreferrer"
              target="_blank"
            >
              Resume
            </a>
          )}
        </div>
        <nav
          aria-label="Social profiles"
          className="text-center w-full flex justify-center space-x-4 mt-5"
        >
          {user.links?.github && (
            <Tooltip content="GitHub">
              <a
                aria-label="GitHub profile"
                className={imageStyles}
                href={user.links.github}
                rel="noopener noreferrer me"
                target="_blank"
              >
                <IconWrapper className={iconStyles} icon={FaGithub} />
              </a>
            </Tooltip>
          )}
          {user.email && (
            <Tooltip content="Mail">
              <a
                aria-label={`Email ${user.email}`}
                className={imageStyles}
                href={`mailto:${user.email}`}
              >
                <IconWrapper className={iconStyles} icon={FaEnvelope} />
              </a>
            </Tooltip>
          )}
          {user.links?.linkedin && (
            <Tooltip content="LinkedIn">
              <a
                aria-label="LinkedIn profile"
                className={imageStyles}
                href={user.links.linkedin}
                rel="noopener noreferrer me"
                target="_blank"
              >
                <IconWrapper className={iconStyles} icon={FaLinkedinIn} />
              </a>
            </Tooltip>
          )}
          {user.links?.discord && (
            <Tooltip content="Discord">
              <a
                aria-label="Discord profile"
                className={imageStyles}
                href={user.links.discord}
                rel="noopener noreferrer"
                target="_blank"
              >
                <IconWrapper className={iconStyles} icon={FaDiscord} />
              </a>
            </Tooltip>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
