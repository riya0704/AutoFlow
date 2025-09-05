import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Rocket, Users, Globe } from "lucide-react";

const phases = [
  {
    icon: Rocket,
    title: "Phase 1: Pilot Program",
    description: "Rollout to a small, internal team to gather feedback and identify critical issues."
  },
  {
    icon: Users,
    title: "Phase 2: Limited Release",
    description: "Expand to a select group of external users or a specific department to test scalability and real-world performance."
  },
  {
    icon: Globe,
    title: "Phase 3: Full Rollout",
    description: "Gradual release to all users, with monitoring and support systems in place."
  }
];

export function RolloutPlanVisual() {
  return (
    <Accordion type="single" collapsible className="w-full mt-4" defaultValue="item-0">
      {phases.map((phase, index) => (
        <AccordionItem value={`item-${index}`} key={index}>
          <AccordionTrigger className="font-medium hover:no-underline">
            <div className="flex items-center gap-3">
              <phase.icon className="size-5 text-primary" />
              {phase.title}
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {phase.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
