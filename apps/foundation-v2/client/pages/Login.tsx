import { useEffect } from "react";
import { useAuth } from "@hole/shared/auth";
import { useNavigate } from "react-router-dom";

/**
 * Login page - Redirects to Auth0 Universal Login
 *
 * This page immediately redirects users to Auth0's hosted login page.
 * No custom login UI - keeps things simple and secure.
 */
export default function Login() {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      // Already logged in, go to homepage
      navigate('/');
    } else if (!isLoading) {
      // Not logged in, redirect to Auth0 Universal Login
      loginWithRedirect({
        appState: {
          returnTo: window.location.pathname
        }
      });
    }
  }, [isAuthenticated, isLoading, loginWithRedirect, navigate]);

  // Show loading state while redirecting
  return (
    <div className="min-h-screen w-full bg-[#F4F4F2] flex items-center justify-center">
      <div className="text-center">
        <div className="text-[#343753] font-agency text-2xl mb-4">
          Redirecting to login...
        </div>
        <div className="text-[#23263C] font-martianmono text-sm">
          You'll be redirected to our secure login page
        </div>
      </div>
    </div>
  );
}
