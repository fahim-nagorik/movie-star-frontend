import Navigation from "@/components/shared/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Welcome to Movie Star 🎬
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Your ultimate destination for movie rentals. Discover, rent, and enjoy the latest films from the comfort of your home.
          </p>
          <div className="bg-card border border-border rounded-lg p-8 max-w-md">
            <p className="text-card-foreground text-lg">Coming Soon</p>
            <p className="text-muted-foreground text-sm mt-2">
              We're working hard to bring you an amazing movie rental experience. Stay tuned!
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
