import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { POST_LOGIN_PATH_KEY } from "./AdminLogin";

/** After a full-page sign-in lands on the home page, sends the user back to the page they asked for. */
const PostLoginRedirect = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const path = sessionStorage.getItem(POST_LOGIN_PATH_KEY);
      if (!session || !path) return;
      sessionStorage.removeItem(POST_LOGIN_PATH_KEY);
      if (path.startsWith("/") && !path.startsWith("//") && window.location.pathname !== path) navigate(path, { replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);
  return null;
};

export default PostLoginRedirect;
