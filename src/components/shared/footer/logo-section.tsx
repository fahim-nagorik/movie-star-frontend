import React from "react";
import Logo from "../logo/Logo";

const LogoSection = () => {
  return (
    <div className="md:col-span-1">
      <Logo className="mb-4" />
      <p className="text-muted-foreground text-sm leading-relaxed">
        Your ultimate destination for movie rentals. Discover, rent, and enjoy the latest films from the comfort of your home.
      </p>
    </div>
  );
};

export default LogoSection;

