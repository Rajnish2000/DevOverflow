"use client";

import * as React from "react";
import { useEffect, useState, useRef } from "react";
import LightLogo from "@/public/images/logo-light.svg";
import DarkLogo from "@/public/images/logo-dark.svg";
import Image from "next/image";
import { useTheme } from "next-themes";

import { Button } from "../../button";
import { cn } from "@/lib/utils";
import Theme from "@/components/navigations/navbar/Theme";
import { redirect } from "next/navigation";
import MobileNavigation from "@/components/navigations/navbar/mobileNavigation";
import { Input } from "../../input";
// Simple logo component for the navbar
const Logo = ({ className, ...props }: React.SVGAttributes<SVGElement>) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  // Use resolvedTheme when available to avoid SSR mismatch
  const activeTheme = resolvedTheme ?? theme;
  const isDark = mounted ? activeTheme === "dark" : false;
  const src = isDark ? DarkLogo : LightLogo;

  return (
    <Image src={src} alt="Logo" className={className} {...(props as any)} />
  );
};

// Hamburger icon component
const HamburgerIcon = ({
  className,
  ...props
}: React.SVGAttributes<SVGElement>) => (
  <svg
    className={cn("pointer-events-none", className)}
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    {...(props as any)}
  >
    <path
      d="M4 12L20 12"
      className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
    />
    <path
      d="M4 12H20"
      className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
    />
    <path
      d="M4 12H20"
      className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
    />
  </svg>
);

// Types
export interface Navbar01NavLink {
  href: string;
  label: string;
  active?: boolean;
}

export interface Navbar01Props extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  logoHref?: string;
  navigationLinks?: Navbar01NavLink[];
  signInText?: string;
  signInHref?: string;
  ctaText?: string;
  ctaHref?: string;
  onSignInClick?: () => void;
  onCtaClick?: () => void;
}

// Default navigation links
const defaultNavigationLinks: Navbar01NavLink[] = [
  { href: "#", label: "Home", active: true },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
];

export const Navbar01 = React.forwardRef<HTMLElement, Navbar01Props>(
  (
    {
      className,
      logo = <Logo />,
      logoHref = "#",
      navigationLinks = defaultNavigationLinks,
      signInText = "Sign In",
      signInHref = "/sign-in",
      ctaText = "Get Started",
      ctaHref = "#get-started",
      onSignInClick,
      onCtaClick,
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLElement>(null);

    // Combine refs
    const combinedRef = React.useCallback(
      (node: HTMLElement | null) => {
        containerRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    return (
      <header
        ref={combinedRef}
        className={cn(
          "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur px-4 md:px-6 ",
          className,
        )}
        {...(props as any)}
      >
        <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-4">
          <div className="flex items-center gap-2 justify-around w-full">
            <div className="flex items-center gap-6">
              <div className="text-2xl">
                <Logo />
              </div>
            </div>
            <div className="hidden md:flex md:items-center md:gap-6">
              <Input
                placeholder="Search..."
                className="py-5 w-[50vw] outline-none border-none focus:ring-0"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              onClick={() => {
                redirect(signInHref);
              }}
            >
              {signInText}
            </Button>
            {/* <Button
              size="sm"
              className="text-sm font-medium px-4 h-9 rounded-md shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                if (onCtaClick) onCtaClick();
              }}
            >
              {ctaText}
            </Button> */}
            <Theme />
            <MobileNavigation />
          </div>
        </div>
      </header>
    );
  },
);

Navbar01.displayName = "Navbar01";

export { Logo, HamburgerIcon };
