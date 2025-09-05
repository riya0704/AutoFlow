import { Logo } from "@/components/icons/logo";

export function Header() {
  return (
    <header className="p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <Logo />
        <h1 className="text-3xl font-bold font-headline text-foreground">
          AutoFlow
        </h1>
      </div>
    </header>
  );
}
