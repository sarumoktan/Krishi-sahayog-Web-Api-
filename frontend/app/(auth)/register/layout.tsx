import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Create an Account | Krishi Sahayog",
  description: "Register as a Farmer, Buyer, Expert, or Officer on Krishi Sahayog.",
};

export default function RegisterLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}