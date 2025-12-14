import Link from "next/link";
import React from "react";

import { HamburgerIcon, Logo } from "@/components/ui/shadcn-io/navbar-01";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import NavLinks from "./NavLinks";

const MobileNavigation = () => {
  return (
    <Sheet>
      <SheetTrigger>
        <HamburgerIcon />
      </SheetTrigger>
      <SheetContent
        side={"left"}
        className="w-[250px] border-none background-light900_dark200 sm:w-[300px]"
      >
        <SheetTitle className="hidden">Navigation</SheetTitle>
        <Link className="mb-4 block text-lg font-semibold" href="/">
          <Logo className="text-xl" />
        </Link>
        <div className="no-scrollbar flex h-[calc(100vh-80px)] flex-col justify-between overflow-y-auto">
          <div className="mt-5 flex flex-col gap-5">
            <SheetClose asChild>
              <NavLinks />
            </SheetClose>
          </div>
          <div className="mt-2 flex flex-col gap-4">
            <SheetClose asChild className="flex justify-center">
              <Link
                href="/sign-in"
                className="flex w-full cursor-pointer rounded-md bg-gray-800 px-3 py-2 text-center text-sm font-medium text-primary-500 no-underline transition-colors hover:bg-accent hover:text-accent-foreground active:primary-gradient"
              >
                Login
              </Link>
            </SheetClose>
            <SheetClose asChild className="flex justify-center">
              <Link
                href="/sign-up"
                className="flex w-full cursor-pointer rounded-md bg-gray-800 px-3 py-2 text-center text-sm font-medium text-primary-500 no-underline transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Sign Up
              </Link>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNavigation;
