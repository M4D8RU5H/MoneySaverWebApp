import { Wallet } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type FieldErrors } from "react-hook-form"; 
import { AlertCircle } from "lucide-react"; // Dodaj ikonę dla ostrzeżeń

interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  errors?: FieldErrors<any>;
}

export const AuthCard = ({ title, description, children, errors }: AuthCardProps) => {
  // Wyciągamy błąd globalny (root) - react-hook-form często trzyma go w root.server lub root
  const globalError = errors?.root?.message || (errors?.root as any)?.server?.message;

  return (
    <Card className="w-full sm:max-w-md shadow-2xl border-none bg-card text-card-foreground">
      <CardHeader className="space-y-1 text-center">
        <div className="mx-auto bg-primary text-primary-foreground p-3 rounded-2xl w-fit mb-4 shadow-lg">
          <Wallet className="h-6 w-6" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {globalError && (
          <div 
            role="alert"
            className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20 animate-in slide-in-from-top-1"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{globalError}</p>
          </div>
        )}
        
        {children}
      </CardContent>
    </Card>
  );
};