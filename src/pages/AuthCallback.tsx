import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authService } from "@/services/authService";
import LoadingSpinner from "@/components/LoadingSpinner";

const AuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const state = searchParams.get('state'); // For a URL like /products?product=123


  useEffect(() => {
    console.log("AuthCallback state param:", state);
    // Set authentication status to true
    authService.setAuthenticated(state === "false" ? false : true);

    // Redirect to tickets page after a brief moment
    const timer = setTimeout(() => {
      navigate("/tickets");
    }, 500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return <LoadingSpinner message="Completing authentication..." />;
};

export default AuthCallback;
