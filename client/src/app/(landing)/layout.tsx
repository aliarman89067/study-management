import { Navbar } from "@/components/landing/navbar";
import { ReactNode } from "react";

const LandingLayout = ({ children }: { children: ReactNode }) => {
  return (
    <section className="flex flex-col max-w-6xl w-full mx-auto">
      <Navbar />
      {children}
    </section>
  );
};

export default LandingLayout;
