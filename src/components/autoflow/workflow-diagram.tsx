import { ArrowDown } from "lucide-react";

const WorkflowStep = ({ children, isEnd = false }: { children: React.ReactNode, isEnd?: boolean }) => (
  <>
    <div className="border-2 border-primary bg-secondary/30 rounded-lg px-6 py-3 text-center font-medium text-foreground shadow-sm">
      {children}
    </div>
    {!isEnd && <ArrowDown className="mx-auto my-2 text-primary/50" />}
  </>
);

export function WorkflowDiagram() {
  return (
    <div className="mt-6 flex flex-col items-center">
      <WorkflowStep>Start: User Input</WorkflowStep>
      <WorkflowStep>Process Input Data</WorkflowStep>
      <WorkflowStep>External API Call</WorkflowStep>
      <WorkflowStep>Handle API Response</WorkflowStep>
      <WorkflowStep isEnd>End: Update UI</WorkflowStep>
    </div>
  );
}
