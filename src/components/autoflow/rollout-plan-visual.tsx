import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Rocket, Users, Globe, Building, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Phase {
  title: string;
  description: string;
}

interface RolloutPlanVisualProps {
  phases: Phase[];
}

const iconMap: { [key: string]: LucideIcon } = {
  "Phase 1": Rocket,
  "Phase 2": Users,
  "Phase 3": Globe,
  "Pilot": Rocket,
  "Internal": Rocket,
  "Limited": Users,
  "Beta": Users,
  "Full": Globe,
  "Public": Globe,
  "Enterprise": Building,
  "Targeted": Target,
};

const getIconForPhase = (title: string): LucideIcon => {
  for (const key in iconMap) {
    if (title.toLowerCase().includes(key.toLowerCase())) {
      return iconMap[key];
    }
  }
  return Rocket; // Default icon
};


export function RolloutPlanVisual({ phases }: RolloutPlanVisualProps) {
  if (!phases || phases.length === 0) {
    return <p className="mt-4 text-muted-foreground">No rollout plan phases available.</p>;
  }
  
  return (
    <Accordion type="single" collapsible className="w-full mt-4" defaultValue="item-0">
      {phases.map((phase, index) => {
        const Icon = getIconForPhase(phase.title);
        return (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="font-medium hover:no-underline">
              <div className="flex items-center gap-3">
                <Icon className="size-5 text-primary" />
                {phase.title}
              </div>
            </AccordionTrigger>
            <AccordionContent>
              {phase.description}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
