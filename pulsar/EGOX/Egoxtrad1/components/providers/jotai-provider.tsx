"use client";

import { Provider } from "jotai";
import React from "react";

type JotaiProviderProps = {
  children: React.ReactNode;
};

const JotaiProvider: React.FC<JotaiProviderProps> = ({ children }) => {
  return <Provider>{children}</Provider>;
};

export default JotaiProvider;
