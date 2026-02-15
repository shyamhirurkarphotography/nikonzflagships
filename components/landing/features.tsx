import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Focus, Zap, Eye, Shield, Layers, Wifi } from "lucide-react";

const features = [
  {
    icon: Focus,
    title: "493-Point AF System",
    description:
      "Blazing-fast autofocus that tracks subjects across the entire frame with pinpoint precision.",
  },
  {
    icon: Zap,
    title: "120fps Burst Shooting",
    description:
      "Never miss a moment with continuous shooting speeds that freeze the fastest action.",
  },
  {
    icon: Eye,
    title: "Real-Time Eye AF",
    description:
      "Advanced AI-powered eye detection for humans, animals, and vehicles in any lighting condition.",
  },
  {
    icon: Shield,
    title: "Weather-Sealed Body",
    description:
      "Built to endure the harshest conditions — dust, moisture, and extreme temperatures.",
  },
  {
    icon: Layers,
    title: "Stacked CMOS Sensor",
    description:
      "Next-generation sensor with dedicated processing layers for unmatched speed and image quality.",
  },
  {
    icon: Wifi,
    title: "Wireless Workflow",
    description:
      "Seamless connectivity with built-in Wi-Fi 6 and Bluetooth for instant sharing and remote control.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built for Professionals
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Every feature engineered to help you capture extraordinary images.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-2" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
