import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { SEO } from "@/lib/seo";
import { COMPANY } from "@/data/company";

const PLACES = [
  { to: "/calculator", title: "Missed call calculator", body: "See what unanswered calls could be worth to your company." },
  { to: "/how-it-works", title: "How it works", body: "What happens from the first ring to the booked job." },
  { to: "/results", title: "Results", body: "Real numbers from real contractors." },
  { to: "/industries", title: "Industries", body: "Built for roofing and the home service trades." },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SEO title="Page not found | Summit Voice AI" description="That page does not exist." noIndex />
      <main id="main" className="relative isolate overflow-clip bg-[#070D1A] text-white">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(0,102,255,0.20), transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-[1120px] px-5 pb-[var(--section-y)] pt-[calc(var(--section-y)+72px)] sm:px-8">
          <p className="t-eyebrow text-[color:var(--on-dark-muted)]">Error 404</p>
          <h1 className="t-h1 mt-4 !max-w-none text-white">
            That page is not here. <span className="t-dim sm:block">Let us get you back on track.</span>
          </h1>
          <p className="t-lede mt-5 text-[color:var(--on-dark-body)]">
            The link may be old or mistyped. Here is where most people were headed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn-1">
              Back to home <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={COMPANY.phoneHref} className="btn-2">
              <Phone className="h-4 w-4" aria-hidden="true" /> Hear it live: {COMPANY.phone}
            </a>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLACES.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="card-dark group flex h-full flex-col p-6">
                  <span className="t-h3 text-white">{p.title}</span>
                  <span className="t-body mt-2 text-[color:var(--on-dark-body)]">{p.body}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-summit-cyan">
                    Go there <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
};

export default NotFound;
