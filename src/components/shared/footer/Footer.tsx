"use client";

import { Separator } from "@/components/ui/separator";
import LogoSection from "./logo-section";
import CompanySection from "./company-section";
import LegalSection from "./legal-section";

export default function Footer() {
  return (
    <footer className="py-16 px-4 bg-card border-t border-border">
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

        <Separator className="my-8" />

        {/* Modern Bottom Section */}
        <div className="flex flex-col justify-center items-center gap-2">
          <p className="text-muted-foreground text-sm">
            Copyright © {new Date().getFullYear()} Movie Star. All Rights Reserved
          </p>
          <p className="text-muted-foreground text-sm">
            A product of <span className="font-semibold text-foreground">Nagorik Technologies Ltd.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

