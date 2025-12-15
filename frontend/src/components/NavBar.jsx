import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef(null);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -90;
    const y =
      el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
   <nav
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
    ${
      scrolled
        ? "bg-white/80 backdrop-blur-xl border-b border-gray-200 text-gray-800"
        : "bg-white/40 backdrop-blur-md text-gray-600"
    }
  `}
>



      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/assets/logo.png" alt="Logo" className="h-24 w-auto" />
        
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <button onClick={() => handleScroll("how-it-works")} className="nav-link">
            How it works
          </button>
          <button onClick={() => handleScroll("features-boxes")} className="nav-link">
            Features
          </button>
          <button onClick={() => handleScroll("testimonials")} className="nav-link">
            Testimonials
          </button>

          {/* Tools Dropdown */}
          <div className="relative" ref={toolsRef}>
            <button
              onClick={() => setToolsOpen((p) => !p)}
              className="nav-link flex items-center gap-1"
            >   
              Tools
              <span className={`transition ${toolsOpen ? "rotate-180" : ""}`}></span>
            </button>

            {toolsOpen && (
              <div className="dropdown-panel">
                {[
                  ["Email", "/email"],
                  ["Article", "/article"],
                  ["Books", "/books"],
                  ["Movies", "/movies"],
                  ["Translate", "/translate"],
                  ["Travel", "/travel"],
                  ["AI Chat", "/aichat"],
                ].map(([label, path]) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setToolsOpen(false)}
                    className="dropdown-item"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Auth */}
        <div className="hidden lg:flex items-center gap-3">
          <Link to="/login" className="nav-link">
            Login
          </Link>
          <Link to="/signup" className="primary-btn">
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen((p) => !p)}
          className="lg:hidden text-gray-800 text-2xl focus:outline-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white/90 backdrop-blur-xl border-t">
          <div className="flex flex-col p-6 gap-5 text-gray-700 font-medium">
            <button onClick={() => handleScroll("how-it-works")}>How it works</button>
            <button onClick={() => handleScroll("features-boxes")}>Features</button>
            <button onClick={() => handleScroll("testimonials")}>Testimonials</button>

            <div className="border-t pt-4 space-y-3">
              {[
                ["Email", "/email"],
                ["Article", "/article"],
                ["Books", "/books"],
                ["Movies", "/movies"],
                ["Translate", "/translate"],
                ["Travel", "/travel"],
                ["AI Chat", "/aichat"],
              ].map(([label, path]) => (
                <Link key={path} to={path} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t flex flex-col gap-3">
              <Link to="/login">Login</Link>
              <Link to="/signup" className="primary-btn text-center">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
