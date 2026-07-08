"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  function Submit() {
    router.push("/staff/staff_dashboard");
  }

  return (
    <div>
      <main>
        <div className="flex justify-center p-10 bg-gray-100">
          <div className="w-100 backdrop-blur-md  border-1 border-gray-300 p-5 bg-white rounded-xl shadow-lg">
            <Image
              src="/LOGO.png"
              alt="Logo"
              width={120}
              height={120}
              className="mx-auto"
            />

            <h1 className="text-2xl font-bold text-center mb-6">
              Wash & Refill Laundry Management system
            </h1>

            <div className="mb-4">
              <label htmlFor="username" className="block mb-1">
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                className="w-full border rounded-lg p-2"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="password" className="block mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="w-full border rounded-lg p-2"
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                Sign in
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}