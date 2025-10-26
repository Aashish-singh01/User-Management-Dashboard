import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchUserById } from "@/lib/api";
import { getLocalUsers } from "@/lib/storage";
import { User } from "@/types/user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Mail, Phone, Globe, Building2, MapPin, User as UserIcon } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

const UserDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  const { data: apiUser, isLoading, error } = useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(Number(id)),
    enabled: !!id,
  });

  useEffect(() => {
    if (apiUser) {
      setUser(apiUser);
    } else {
      // Check local storage for user
      const localUsers = getLocalUsers();
      const localUser = localUsers.find((u) => u.id === Number(id));
      if (localUser) {
        setUser(localUser);
      }
    }
  }, [apiUser, id]);

  if (isLoading) return <LoadingSpinner />;

  if (error || !user) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-destructive">User not found</p>
        <Button onClick={() => navigate("/")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Users
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button onClick={() => navigate("/")} variant="outline">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Users
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <UserIcon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-3xl">{user.name}</CardTitle>
              {user.username && (
                <p className="text-muted-foreground">@{user.username}</p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Contact Information</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground">{user.phone}</p>
                  </div>
                </div>

                {user.website && (
                  <div className="flex items-start space-x-3">
                    <Globe className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Website</p>
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {user.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Company</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Building2 className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Company Name</p>
                    <p className="text-foreground">{user.company.name}</p>
                  </div>
                </div>

                {user.company.catchPhrase && (
                  <div className="pl-8">
                    <p className="text-sm text-muted-foreground">Tagline</p>
                    <p className="text-foreground italic">{user.company.catchPhrase}</p>
                  </div>
                )}

                {user.company.bs && (
                  <div className="pl-8">
                    <p className="text-sm text-muted-foreground">Business</p>
                    <p className="text-foreground">{user.company.bs}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {user.address && (
            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold text-foreground mb-4">Address</h3>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-foreground">
                    {user.address.suite}, {user.address.street}
                  </p>
                  <p className="text-foreground">
                    {user.address.city}, {user.address.zipcode}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDetails;
