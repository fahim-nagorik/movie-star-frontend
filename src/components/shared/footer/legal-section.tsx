import Link from "next/link";
import React from "react";

const LegalSection = () => {
  return (
    <div className="md:col-span-1">
      <h3 className="text-white font-semibold mb-4">Legal Info</h3>
      <ul className="space-y-2 text-slate-400">
        <li>
          <Link
            href="/privacy"
            className="hover:text-white transition-colors text-sm"
          >
            Privacy Policy
          </Link>
        </li>
        <li>
          <Link
            href="/terms"
            className="hover:text-white transition-colors text-sm"
          >
            Terms & Conditions
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default LegalSection;

