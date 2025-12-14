import Link from "next/link";
import React from "react";

import NavLinks from "./navbar/NavLinks";

const LeftSideBar = () => {
  return (
    <div className="sticky hidden w-64 flex-col gap-30 border-r border-slate-200 bg-white p-4 lg:flex dark:border-slate-800 dark:bg-slate-900">
      <section>
        <NavLinks />
      </section>
      <div className="mt-2 flex flex-col gap-4">
        <Link
          href="/sign-in"
          className="flex w-full cursor-pointer justify-center rounded-md bg-gray-800 px-3 py-2 text-sm font-medium text-primary-500 no-underline transition-colors hover:bg-accent hover:text-accent-foreground active:primary-gradient"
        >
          Login
        </Link>
        <Link
          href="/sign-up"
          className="flex w-full cursor-pointer justify-center rounded-md bg-gray-800 px-3 py-2 text-sm font-medium text-primary-500 no-underline transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default LeftSideBar;
