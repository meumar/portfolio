"use client";

import { useContext } from "react";

import UserContext from "@/context/UserDetailsContext";

const Summary = () => {
  const user = useContext(UserContext);

  return (
    <section aria-label="About">
      <div className="w-full space-y-4">
        <p className="text-base leading-relaxed">{user.summary}</p>
        {user.interests && user.interests.length > 0 && (
          <div>
            <h2 className="text-base font-semibold mb-2">
              Currently interested in
            </h2>
            <ul className="list-disc list-inside space-y-1 text-base text-default-600">
              {user.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        )}
        {user.closing && (
          <p className="text-base leading-relaxed">{user.closing}</p>
        )}
        {user.tagline && (
          <p className="text-base italic text-default-500">{user.tagline}</p>
        )}
      </div>
    </section>
  );
};

export default Summary;
