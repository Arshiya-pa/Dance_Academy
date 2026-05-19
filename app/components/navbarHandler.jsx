"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar/Navbar";

export default function NavbarHandler() {
    const pathname = usePathname();

  return (
    <>
       {pathname === "/home" && <Navbar />}
    </>
  );
}