import { UserX } from "lucide-react";

interface EmptyStateProps {
  message?: string;
}

const EmptyState = ({ message = "No users found" }: EmptyStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center space-y-4">
        <UserX className="h-12 w-12 text-muted-foreground mx-auto" />
        <p className="text-lg text-muted-foreground">{message}</p>
      </div>
    </div>
  );
};

export default EmptyState;
