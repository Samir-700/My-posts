"use client";

import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import React from "react";

export default function SignInPage() {
  const router = useRouter();

  const handleSignIn = async () => {
    // ask next-auth to sign in and redirect to home
    await signIn(undefined, { callbackUrl: "/" });
    // fallback redirect in case signIn does not redirect
    router.push("/");
  };

  return (
    <div className="flex flex-col items-center justify-center py-16">
      <h1 className="text-2xl font-semibold mb-6">Sign in</h1>

      <div className="w-full max-w-sm">
        <Button onClick={handleSignIn} className="w-full">
          Sign in
        </Button>
      </div>
    </div>
  );
}
