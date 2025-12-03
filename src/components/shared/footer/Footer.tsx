"use client";

import { Separator } from "@/components/ui/separator";
import LogoSection from "./logo-section";
import CompanySection from "./company-section";
import LegalSection from "./legal-section";

export default function Footer() {
  return (
    <footer className="py-16 px-4 bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <LogoSection />

          {/* Important link section */}
          <div className=" flex flex-col items-start md:items-end">
            <CompanySection />
          </div>

          {/* Legal section */}
          <div className=" flex flex-col items-start md:items-end">
            <LegalSection />
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        {/* Modern Bottom Section */}
        <div className="flex flex-col md:flex-row justify-center items-center">
          <div className="flex items-center space-x-6">
            <p className="text-slate-400 text-sm">
              Copyright © {new Date().getFullYear()} Movie Star. All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

