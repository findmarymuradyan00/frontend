import React from "react";
import type { Context } from "./types";

export const UserContext= React.createContext<Context | null>(null)