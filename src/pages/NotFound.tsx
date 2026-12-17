import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SEO } from "@/lib/seo";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <>
      <SEO title="Page not found | Summit Voice AI" description="That page does not exist." noIndex />
      <main id="main" className="min-h-[70vh] flex items-center justify-center bg-background pt-24">
        <div className="text-center px-5">
          <h1 className="font-display text-4xl font-bold mb-4">404</h1>
          <p className="text-xl text-summit-slate mb-4">Oops! Page not found</p>
          <a href="/" className="text-summit-blue hover:text-summit-ink underline">
            Return to Home
          </a>
        </div>
      </main>
    </>
  );
};

export default NotFound;
