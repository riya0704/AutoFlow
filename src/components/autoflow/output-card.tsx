import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface OutputCardProps {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
  className?: string;
}

export function OutputCard({ title, icon: Icon, children, className }: OutputCardProps) {
  return (
    <Card className={cn("shadow-md hover:shadow-lg transition-shadow duration-300 bg-card", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline text-xl">
          <Icon className="size-6 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
