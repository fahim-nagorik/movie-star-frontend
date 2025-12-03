import Link from "next/link";
import React from "react";

const CompanySection = () => {
  return (
    <div className="md:col-span-1">
      <h3 className="text-foreground font-semibold mb-4">Important Links</h3>
      <ul className="space-y-2 text-muted-foreground">
        <li>
          <Link
            href="/about"
            className="hover:text-foreground transition-colors text-sm"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="hover:text-foreground transition-colors text-sm"
          >
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default CompanySection;

