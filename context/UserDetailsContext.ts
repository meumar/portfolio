import type { Profile } from "@/config/profile";

import React from "react";

const UserContext = React.createContext<Partial<Profile>>({});

export default UserContext;
