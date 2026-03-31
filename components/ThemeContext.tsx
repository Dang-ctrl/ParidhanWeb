"use client";
import { createContext, useContext } from "react";

const Ctx = createContext<{ isDark: boolean }>({ isDark: true });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <Ctx.Provider value={{ isDark: true }}>{children}</Ctx.Provider>;
}
export const useTheme = () => useContext(Ctx);
