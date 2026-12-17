import { usePostLoginRedirect } from "@filedgr/web-core/auth";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Completes a redirect-mode sign-in: Web3Auth brings the user back to a
 * freshly booted app, and this returns them to the route they signed in from
 * once the session is confirmed (web-core's usePostLoginRedirect).
 *
 * Renders nothing. It lives inside the router because it navigates.
 */
export const PostLoginRedirect = () => {
  const navigate = useNavigate();
  // `replace`, so Back does not return to a half-completed auth step.
  usePostLoginRedirect(
    useCallback((to: string) => navigate(to, { replace: true }), [navigate])
  );
  return null;
};
