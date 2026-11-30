"use client";

const code = `try{document.documentElement.dataset.theme=localStorage.getItem("talessa-theme")==="dark"?"dark":"light"}catch(e){}`;

/**
 * Ставить збережену тему на `<html>` до першого малювання, щоб сторінка не блимала світлою.
 * Тип міняється на клієнті, щоб React не попереджав про тег script (гайд Next.js «Preventing Flash»).
 * Тому компонент клієнтський: у серверному компоненті `window` ніколи не буде, і тип не зміниться.
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
