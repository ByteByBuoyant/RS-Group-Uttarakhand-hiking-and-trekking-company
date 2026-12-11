import { useAuth } from "@/lib/AuthContext";
import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LogOut, Search, X, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import LoginModal from "./LoginModal";

const Portal = ({ children }) => createPortal(children, document.body);

const jLe = [
  "Kedarkantha Trek",
  "Brahmatal Trek",
  "Niti Valley & Timmersain Mahadev",
  "Panchachuli Base Camp Trek",
  "Rudranath Yatra Trek",
  "Valley of Flowers",
  "Adi Kailash & Om Parvat Yatra",
  "Panch Kedar Yatra",
  "Ali Bedni Bugyal Trek",
  "Kuari Pass Trek",
  "Har Ki Dun Trek",
  "Dayara Bugyal",
  "Sandakphu Trek",
  "Bali Pass Trek",
  "Kuang Chaur Trek",
  "Kedar Kantha Trek",
];

function Navbar() {
  const t = useNavigate(),
    location = useLocation(),
    [e, n] = React.useState(false),
    [a, o] = React.useState(false),
    [s, c] = React.useState(false),
    [d, u] = React.useState(""),
    { user: y, logout: m } = useAuth(),
    k = () => n(!e),
    v = [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Upcoming Treks",
        path: "/alltreks?type=Upcoming",
      },
      {
        name: "All Treks",
        path: "/alltreks",
      },
      {
        name: "About",
        path: "/aboutUs",
      },
      {
        name: "Contact",
        path: "/contact",
      },
    ],
    b = jLe.filter((w) => w.toLowerCase().includes(d.toLowerCase()));

  // Desktop search execution
  const handleSearchKeyPress = (event) => {
    if (event.key === "Enter" && event.target.value.trim()) {
      t(`/alltreks?search=${encodeURIComponent(event.target.value.trim())}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full Division-container z-50 flex items-center justify-between gap-2 px-3.5 py-2 md:px-6 md:py-3">
      <div
        onClick={() => t("/")}
        className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none min-w-0"
      >
        <img
          src="/logoExtraLarge.jpg"
          alt="RS Group Uttarakhand"
          width="80"
          height="80"
          fetchPriority="high"
          decoding="sync"
          className="h-12 sm:h-14 md:h-20 w-auto shrink-0 object-contain rounded-lg shadow-lg border border-white/20"
        />
        <div className="leading-tight min-w-0">
          <div className="text-white font-display font-bold text-[15px] sm:text-lg md:text-xl tracking-wide select-none drop-shadow truncate">
            RS Group Uttarakhand
          </div>
          <div className="text-white text-[11px] sm:text-xs md:text-sm mt-0.5 font-semibold tracking-wide sm:tracking-wider select-none drop-shadow-sm truncate">
            Your Trusted Path To Adventure
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-10">
        <div className="relative">
          <input
            type="text"
            onKeyDown={handleSearchKeyPress}
            placeholder="Search treks..."
            className="w-80 px-5 py-2.5 text-base font-medium text-white border border-white/35 rounded-full bg-white/10 placeholder-white/80 focus:outline-none focus:ring-1 focus:ring-white focus:w-[350px] transition-all duration-300"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80 pointer-events-none" />
        </div>

        <ul className="flex items-center gap-10 text-white font-bold text-[18px]">
          {v.map((w) => {
            const currentFull = location.pathname + location.search;
            const isActive =
              w.path === "/"
                ? location.pathname === "/"
                : w.path.includes("?")
                ? currentFull.toLowerCase() === w.path.toLowerCase()
                : location.pathname === w.path && !location.search.toLowerCase().includes("type=upcoming");
            return (
              <li
                key={w.name}
                onClick={() => t(w.path)}
                className={`cursor-pointer hover:text-white hover:scale-105 active:scale-95 transition-all duration-150 tracking-wide font-semibold px-3 py-1 rounded-full ${
                  isActive ? "bg-white/20 text-white shadow-sm" : "text-white/95"
                }`}
              >
                {w.name}
              </li>
            );
          })}
          <li>
            {y ? (
              <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-full py-1 pl-3 pr-1.5">
                <span className="text-white text-xs font-medium">
                  Hi, {y.given_name}
                </span>
                <button
                  onClick={m}
                  className="bg-white/20 hover:bg-red-500/20 hover:text-red-400 p-1.5 rounded-full text-white/85 transition-all duration-200"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => o(true)}
                className="bg-white text-[#f25b23] font-bold rounded-full px-6 py-2.5 text-sm shadow-lg hover:bg-white/90 hover:scale-[1.03] transition-all duration-200"
              >
                Login
              </button>
            )}
          </li>
        </ul>
      </div>

      <div className="md:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          onClick={() => c((w) => !w)}
          className="p-2 rounded-xl bg-white/15 border border-white/25 text-white hover:bg-white/25 active:scale-90 active:bg-white/30 transition-all duration-150"
        >
          <Search size={20} />
        </button>
        <button
          onClick={k}
          className="p-2 rounded-xl bg-white/15 border border-white/25 text-white hover:bg-white/25 active:scale-90 active:bg-white/30 transition-all duration-150"
        >
          {e ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {s && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 top-full w-full px-4 mt-2 md:hidden"
          >
            <div className="relative">
              <input
                type="text"
                value={d}
                onChange={(w) => u(w.target.value)}
                onKeyDown={(evt) => {
                  if (evt.key === "Enter" && d.trim()) {
                    c(false);
                    t(`/alltreks?search=${encodeURIComponent(d.trim())}`);
                  }
                }}
                placeholder="Search treks..."
                className="w-full px-4 py-3 rounded-xl bg-[#efe5d5] border border-[#2b241d]/12 text-[#2b241d] focus:outline-none focus:ring-2 focus:ring-[#f25b23]"
              />
              {d && (
                <div className="mt-2 bg-[#efe5d5] border border-[#2b241d]/12 rounded-xl shadow-2xl shadow-[rgba(43,36,29,0.12)] overflow-hidden max-h-60 overflow-y-auto">
                  {b.map((w) => (
                    <div
                      key={w}
                      onClick={() => {
                        u("");
                        c(false);
                        t(`/alltreks?search=${encodeURIComponent(w)}`);
                      }}
                      className="px-4 py-3 text-sm text-[#2b241d] hover:bg-[#efe5d5]/30 hover:text-[#2b241d] cursor-pointer"
                    >
                      {w}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {e && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-4 top-full mt-2 w-72 md:hidden bg-[#f4ede1]/95 backdrop-blur-xl border border-[#2b241d]/12 rounded-2xl shadow-2xl shadow-[rgba(43,36,29,0.12)] p-4 z-40"
          >
            <ul className="flex flex-col space-y-1.5">
              {v.map((w) => {
                const currentFull = location.pathname + location.search;
                const isActive =
                  w.path === "/"
                    ? location.pathname === "/"
                    : w.path.includes("?")
                    ? currentFull.toLowerCase() === w.path.toLowerCase()
                    : location.pathname === w.path && !location.search.toLowerCase().includes("type=upcoming");
                return (
                  <li key={w.name}>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        t(w.path);
                        n(false);
                      }}
                      className={`w-full flex items-center justify-between text-left px-4 py-2.5 rounded-xl font-semibold transition-all duration-150 active:scale-[0.97] active:bg-[#f25b23]/20 ${
                        isActive
                          ? "bg-[#f25b23]/15 text-[#f25b23] border border-[#f25b23]/30"
                          : "text-[#2b241d] hover:bg-[#efe5d5]/60"
                      }`}
                    >
                      <span>{w.name}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#f25b23]" />
                      )}
                    </motion.button>
                  </li>
                );
              })}
              <li className="pt-2">
                {y ? (
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      m();
                      n(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-[#efe5d5]/40 hover:bg-red-500/10 active:scale-95 border border-[#2b241d]/12 text-[#2b241d] font-semibold py-3 rounded-xl transition-all duration-150"
                  >
                    <LogOut size={16} />
                    <span>Logout ({y.given_name})</span>
                  </motion.button>
                ) : (
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      o(true);
                      n(false);
                    }}
                    className="w-full bg-gradient-to-r from-[#f25b23] to-[#f25b23] text-white font-semibold py-3 rounded-xl shadow-lg active:scale-95 transition-all duration-150"
                  >
                    Login
                  </motion.button>
                )}
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {a && (
        <Portal>
          <LoginModal onClose={() => o(false)} />
        </Portal>
      )}
    </header>
  );
}

export default Navbar;
