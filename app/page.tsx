"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/login");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1220]">
      <div className="w-8 h-8 border-4 border-[#16A085]/20 border-t-[#16A085] rounded-full animate-spin"></div>
    </div>
  );
}
