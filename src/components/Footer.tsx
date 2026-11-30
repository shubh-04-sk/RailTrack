import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white py-4 px-4 sm:px-6 md:px-8 text-xs text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span>🛤️</span>
          <span className="font-bold text-slate-700">Railtrack</span>
          <span className="text-slate-300">•</span>
          <span>© 2026 Train Journey Planner</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-medium">
          <NavLink
            to="/plan-journey"
            className={({ isActive }) =>
              `hover:text-[#902D41] transition ${
                isActive
                  ? " text-[#902D41] font-bold"
                  : "text-slate-600  hover:text-[#902D41] font-medium"
              }`
            }
          >
            Plan Journey
          </NavLink>
          <span className="text-slate-300">•</span>
          <NavLink
            to="/my-journey"
            className={({ isActive }) =>
              `hover:text-[#902D41] transition ${
                isActive
                  ? " text-[#902D41] font-bold "
                  : "text-slate-600  hover:text-[#902D41] font-medium"
              }`
            }
          >
            My Journeys
          </NavLink>
          <span className="text-slate-300">•</span>
          <NavLink
            to="/travel-state"
            // className="hover:text-[#902D41] transition"
            className={({ isActive }) =>
              `hover:text-[#902D41] transition ${
                isActive
                  ? " text-[#902D41] font-bold"
                  : "text-slate-600  hover:text-[#902D41] font-medium"
              }`
            }
          >
            Travel Stats
          </NavLink>
          <span className="text-slate-300">•</span>
          <NavLink
            to="https://transport.opendata.ch"
            target="_blank"
            className="hover:text-[#902D41] transition text-slate-400"
          >
            Swiss Open Data ↗
          </NavLink>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
