import { useState, useEffect } from "react";
import { authService } from "@/services/authService";
import { Button } from "@/components/ui/button";
import { LogIn, LogOut } from "lucide-react";

const AuthButton = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication status on mount
    setIsAuthenticated(authService.isAuthenticated());

    // Optional: Set up an interval to check auth status periodically
    const interval = setInterval(() => {
      setIsAuthenticated(authService.isAuthenticated());
    }, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, []);

  if (isAuthenticated) {
    return (
      <Button
        onClick={() => {
          authService.logout();
          setIsAuthenticated(false);
        }}
        variant="outline"
        size="lg"
      >
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    );
  }

  return (
    <Button
      onClick={() => authService.login()}
      variant="outline"
      size="lg"
    >
      <LogIn className="mr-2 h-4 w-4" />
      Login
    </Button>
  );
};

export default AuthButton;
