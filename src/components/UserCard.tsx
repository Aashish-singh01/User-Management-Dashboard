import { Link } from "react-router-dom";
import { User } from "@/types/user";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {user.name}
              </h3>
              {user.username && (
                <p className="text-sm text-muted-foreground">@{user.username}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 text-primary" />
              <span className="truncate">{user.email}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 text-primary" />
              <span>{user.phone}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Building2 className="h-4 w-4 text-primary" />
              <span className="truncate">{user.company.name}</span>
            </div>
          </div>

          <Link to={`/user/${user.id}`} className="block">
            <Button className="w-full group/button" variant="outline">
              View Details
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserCard;
