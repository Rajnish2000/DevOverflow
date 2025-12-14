import React from "react";

import LeftSideBar from "@/components/navigations/LeftSideBar";
import NavBar from "@/components/navigations/navbar";
import RightSideBar from "@/components/navigations/RightSideBar";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="relative background-light850_dark100">
      <NavBar />
      <div className="flex">
        <LeftSideBar />
        <section className="flex flex-1 flex-col px-6 sm:px-14">
          {children}
        </section>
        <RightSideBar />
      </div>
    </main>
  );
};

export default RootLayout;
