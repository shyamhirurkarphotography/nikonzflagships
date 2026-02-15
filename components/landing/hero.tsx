import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Camera, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Capture Every Detail with{" "}
              <span className="text-primary">NikonZ Flagships</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              Professional-grade mirrorless cameras built for photographers who
              demand the best. Unmatched autofocus, stunning dynamic range, and
              legendary Nikon glass.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg">
                <Link href="/signup">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#features">Learn More</a>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-2xl bg-muted flex items-center justify-center">
              <Camera className="h-24 w-24 text-muted-foreground/50" />
              <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">Z9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
