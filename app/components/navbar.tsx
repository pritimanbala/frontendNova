"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

interface User {
  name: string;
  email?: string;
}

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        router.push("/");
        return;
      }

      try {
        const url = process.env.NEXT_PUBLIC_API_URL;

        if (!url) {
          throw new Error("NEXT_PUBLIC_API_URL is not configured.");
        }

        const res = await fetch(`${url}/auth/get-user`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();

        if (res.ok && data.user) {
          setUser(data.user);
        } else {
          localStorage.removeItem("token");
          router.push("/");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [router]);

  return (
    <div className="bg-black px-4 py-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            NovaNews
          </div>
          <div className="mt-1 text-sm text-white/70">
            {loading ? "Loading..." : `Welcome, ${user?.name || "User"}`}
          </div>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
        <button
          onClick={() => router.push(pathname === "/library" ? "/home" : "/library")}
          className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-gray-200 sm:w-auto"
        >
          {pathname === "/library" ? "Home" : "Library"}
        </button>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            router.push("/");
          }}
          className="w-full rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600 sm:w-auto"
        >
          Log Out
        </button>
        </div>
      </div>
    </div>
  );
}
