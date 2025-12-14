"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import { sidebarLinks } from "@/constants/routes";

const NavLinks = () => {
  const pathName = usePathname();

  return (
    <div className="flex flex-col gap-5">
      {sidebarLinks.map((link, index) => {
        const isActive =
          (pathName.includes(link.route) && link.route.length > 1) ||
          pathName === link.route;
        return (
          <Link
            key={index}
            href={link.route}
            className={`flex w-full cursor-pointer rounded-md px-3 py-3 text-lg font-medium no-underline transition-colors hover:bg-accent hover:text-accent-foreground ${isActive ? "rounded-lg text-light-900 primary-gradient" : "text-dark300_light900"}`}
          >
            <Image
              src={link.imageUrl}
              alt="Home"
              width={20}
              height={20}
              className="mr-3"
            />
            {link.label}
          </Link>
        );
      })}
    </div>
  );
};

export default NavLinks;
