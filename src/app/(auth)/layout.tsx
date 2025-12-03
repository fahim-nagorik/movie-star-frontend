import AuthNavbar from "@/components/shared/navbar/AuthNavbar";
import { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative">
      <AuthNavbar />

      <main
        className="relative w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url(/auth.webp)`,
        }}
      >
        {/* Dark Overlay to Make Text More Visible */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10" />
        <div className="relative z-20 flex h-screen items-center justify-center mx-2 py-4">
          <div className="flex w-full max-w-sm flex-col items-center gap-4 sm:gap-6 rounded-xl bg-white/20 px-4 py-6 sm:px-5 sm:py-8 backdrop-blur-md md:max-w-md lg:max-w-xl lg:px-15 xl:max-w-2xl text-gray-900">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
