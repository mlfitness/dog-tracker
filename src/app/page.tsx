import Image from "next/image";
import DietaryTracker from "@/components/DietaryTracker";
import GroomingTracker from "@/components/GroomingTracker";
import MedicationTracker from "@/components/MedicationTracker";
import DentalTracker from "@/components/DentalTracker";

import VetFinder from "@/components/VetFinder";

export default function Home() {
  return (
    <div className="min-h-screen p-8 sm:p-12 font-sans bg-background">
      <header className="mb-12 text-center">
        <div className="flex flex-col items-center justify-center gap-4 mb-6">
          <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-lg border-4 border-white">
            <Image
              src="/maltese-icon.png"
              alt="Maltese Dog"
              fill
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-primary tracking-tight drop-shadow-sm font-sans">
            Doggo
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          The daily tracker for your Maltese&apos;s best life.
        </p>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <DietaryTracker />
          <GroomingTracker />
          <MedicationTracker />
          <DentalTracker />
          <VetFinder />
        </div>
      </main>

      <footer className="mt-16 text-center text-sm text-gray-400">
        <p>Managed with ❤️ for your furry friend.</p>
      </footer>
    </div>
  );
}
