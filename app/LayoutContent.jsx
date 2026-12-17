"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import FixedBottomDock from "./components/FixedBottomDock";

export default function LayoutContent({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith("/auth");
  const isDashboard = pathname.startsWith("/dashboard");

  // Agar dono me se koi bhi route ho, toh layout components hide ho jayein
  const shouldHideLayout = isAuthPage || isDashboard;

  return (
    <>
      {!shouldHideLayout && <Navbar />}
      <main className="flex-grow">{children}</main>
      {!shouldHideLayout && <Footer />}
      {!shouldHideLayout && <FixedBottomDock />}
    </>
  );
}