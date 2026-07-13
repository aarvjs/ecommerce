"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader } from "@/components/Common";

export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/my-account");
  }, [router]);

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background">
      <Loader />
    </div>
  );
}
