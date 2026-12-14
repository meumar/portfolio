"use client";

import type { Profile } from "@/config/profile";

import React, { useState } from "react";

import UserContext from "./UserDetailsContext";

type UserContextProviderProps = {
  children: React.ReactNode;
  initialUser: Profile;
};

const UserContextProvider = ({
  children,
  initialUser,
}: UserContextProviderProps) => {
  const [user] = useState<Profile>(initialUser);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export default UserContextProvider;
