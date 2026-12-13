import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";

const Mission = lazy(() => import("./pages/Mission"));
const Vision = lazy(() => import("./pages/Vision"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Team = lazy(() => import("./pages/Team"));
const Founder = lazy(() => import("./pages/Founder"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Timeline = lazy(() => import("./pages/Timeline"));
const Gallery = lazy(() => import("./pages/Gallery"));
const EliteSoftDrink = lazy(() => import("./pages/EliteSoftDrink"));
const EliteFashion = lazy(() => import("./pages/EliteFashion"));
const EliteSmartOnline = lazy(() => import("./pages/EliteSmartOnline"));
const Admin = lazy(() => import("./pages/Admin"));

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
        <span
          className="w-4 h-4 rounded-full border-2 border-primary/25 border-t-primary animate-spin"
          aria-hidden="true"
        />
        Loading view...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="mission" element={<Mission />} />
            <Route path="vision" element={<Vision />} />
            <Route path="team" element={<Team />} />
            <Route path="md-joy-hossen" element={<Founder />} />
            <Route path="founder" element={<Navigate to="/md-joy-hossen" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="progress" element={<Navigate to="/dashboard" replace />} />
            <Route path="timeline" element={<Timeline />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="elite-soft-drink" element={<EliteSoftDrink />} />
            <Route
              path="elite-soft-drinks"
              element={<Navigate to="/elite-soft-drink" replace />}
            />
            <Route path="elite-fashion" element={<EliteFashion />} />
            <Route path="elite-1m-fashion" element={<Navigate to="/elite-fashion" replace />} />
            <Route path="elite-smart-online" element={<EliteSmartOnline />} />
            <Route
              path="elite-1m-smart-online-solution"
              element={<Navigate to="/elite-smart-online" replace />}
            />
            <Route path="admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}
