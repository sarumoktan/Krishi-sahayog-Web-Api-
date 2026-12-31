import type { ReactNode } from "react";
import Image from "next/image";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-12">
      {/* Left White Panel (~42%) */}
      <section className="flex items-center justify-center overflow-hidden bg-white px-2 py-8 lg:col-span-5 lg:px-4 lg:py-10">
        <Image
          src="/logo.png"
          alt="Krishi Sahayog"
          width={1200}
          height={600}
          className="h-auto w-full max-w-none object-contain lg:scale-125"
          priority
        />
      </section>

      {/* Right Green Panel (~58%) */}
      <section className="flex items-center justify-center bg-[#0b6b3a] px-6 py-10 text-white sm:px-10 lg:col-span-7 lg:px-12">
        <div className="w-full max-w-3xl">{children}</div>
      </section>
    </main>
  );
}