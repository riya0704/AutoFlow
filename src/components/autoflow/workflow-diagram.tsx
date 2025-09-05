import { ArrowDown } from "lucide-react";

const WorkflowStep = ({ children, isEnd = false }: { children: React.ReactNode, isEnd?: boolean }) => (
  <>
    <div className="border-2 border-primary bg-secondary/30 rounded-lg px-6 py-3 text-center font-medium text-foreground shadow-sm">
      {children}
    </div>
    {!isEnd && <ArrowDown className="mx-auto my-2 text-primary/50" />}
  </>
);

export function WorkflowDiagram({ steps }: { steps: string[] }) {
  if (!steps || steps.length === 0) {
    return (
       <div className="mt-6 flex flex-col items-center">
        <WorkflowStep>Start</WorkflowStep>
        <WorkflowStep>Process</WorkflowStep>
        <WorkflowStep isEnd>End</WorkflowStep>
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-col items-center">
      {steps.map((step, index) => (
        <WorkflowStep key={index} isEnd={index === steps.length - 1}>
          {step}
        </WorkflowStep>
      ))}
    </div>
  );
}
