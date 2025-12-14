"use client";

import Image from "next/image";
import { signIn } from "next-auth/react";
import React from "react";
import { toast } from "sonner";

// import { signIn } from "@/auth";
import ROUTES from "@/constants/routes";

import { Button } from "../ui/button";

const SocialAuthForm = () => {
  const handleSignIn = async (provider: "github" | "google") => {
    try {
      await signIn(provider, { callbackUrl: ROUTES.HOME, redirect: true });
    } catch (err) {
      toast("Sign-in failed", {
        description:
          err instanceof Error
            ? err.message
            : "An unknown error occurred during sign-in.",
        action: {
          label: "Undo",
          onClick: () => console.log("Undo"),
        },
      });
      console.log(err);
    }
    console.log(`Signing in with ${provider}`);
  };

  return (
    <div className="mt-10 flex flex-wrap gap-2.5">
      <Button
        variant="outline"
        className="flex w-full items-center justify-center gap-2 px-4 py-2.5 sm:w-auto"
        onClick={() => handleSignIn("github")}
      >
        <Image
          src="/icons/github.svg"
          alt="Github Logo"
          width={20}
          height={20}
          className="mr-2.5 object-contain invert-colors"
        />
        Continue with GitHub
      </Button>
      <Button
        variant="outline"
        className="flex w-full items-center justify-center gap-2 px-4 py-2.5 sm:w-auto"
        onClick={() => handleSignIn("google")}
      >
        <Image
          src="/icons/google.svg"
          alt="Google Logo"
          width={20}
          height={20}
          className="mr-2.5 object-contain"
        />
        Continue with Google
      </Button>
    </div>
  );
};

export default SocialAuthForm;
