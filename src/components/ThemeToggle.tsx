"use client";
import { useEffect, useState } from "react";
export default function ThemeToggle(){
  const [t,setT] = useState<"dark"|"light">("dark");
  useEffect(()=>{ const s = localStorage.getItem("theme") as "dark"|"light"|null; const prefer = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light":"dark"; const initial = s ?? prefer; setT(initial); document.documentElement.setAttribute("data-theme", initial); },[]);
  return <button onClick={()=>{ const n = t==="dark"?"light":"dark"; setT(n); document.documentElement.setAttribute("data-theme", n); localStorage.setItem("theme", n); }}>{t==="dark"?"Modo Light":"Modo Dark"}</button>;
}