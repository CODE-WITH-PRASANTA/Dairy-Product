import { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  FiGrid,
  FiFileText,
  FiList,
  FiEdit3,
  FiImage,
  FiPackage,
  FiPlusSquare,
  FiMessageSquare,
  FiHelpCircle,
  FiSettings,
  FiChevronDown,
  FiX,
} from "react-icons/fi";

import "./Sidebar.css";

const BRAND_NAME = "TOPLIFE DAIRY";
const BRAND_LOGO =
  "https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyLogo.webp";

const menuItems = [
  { type: "section", text: "Main Menu" },
  {
    text: "Dashboard",
    path: "/",
    icon: <FiGrid size={20} />,
  },

  { type: "section", text: "Content" },
  {
    type: "dropdown",
    text: "Blog",
    icon: <FiFileText size={20} />,
    children: [
      { text: "Add Blog", path: "/blogs/add", icon: <FiEdit3 size={16} /> },
      { text: "Manage Blog", path: "/blogs", icon: <FiList size={16} /> },
    ],
  },
  {
    text: "Gallery",
    path: "/gallery",
    icon: <FiImage size={20} />,
  },

  { type: "section", text: "Store" },
  {
    type: "dropdown",
    text: "Product",
    icon: <FiPackage size={20} />,
    children: [
      {
        text: "Add Product",
        path: "/products/add",
        icon: <FiPlusSquare size={16} />,
      },
      {
        text: "Manage Product",
        path: "/products",
        icon: <FiList size={16} />,
      },
    ],
  },
  {
    text: "Testimonial",
    path: "/testimonials",
    icon: <FiMessageSquare size={20} />,
  },
  {
    text: "Enquiry",
    path: "/enquiries",
    icon: <FiHelpCircle size={20} />,
  },

  { type: "section", text: "Administration" },
  {
    text: "Setting",
    path: "/settings",
    icon: <FiSettings size={20} />,
  },
];

const isPathActive = (pathname, path) =>
  pathname === path || pathname.startsWith(path + "/");

const Sidebar = ({ isCollapsed, isMobileOpen, onClose }) => {
  const location = useLocation();

  const matchedDropdown = useMemo(() => {
    const active = menuItems.find(
      (item) =>
        item.type === "dropdown" &&
        item.children?.some((child) =>
          isPathActive(location.pathname, child.path)
        )
    );
    return active?.text || "";
  }, [location.pathname]);

  const [manualDropdown, setManualDropdown] = useState({
    path: null,
    name: "",
  });

  const openDropdown =
    manualDropdown.path === location.pathname
      ? manualDropdown.name
      : matchedDropdown;

  const showText = !isCollapsed || isMobileOpen;

  const handleNavClick = () => {
    if (isMobileOpen && onClose) onClose();
  };

  const handleDropdownToggle = (text) => {
    if (isCollapsed && !isMobileOpen) return;
    setManualDropdown((prev) => {
      const current =
        prev.path === location.pathname ? prev.name : matchedDropdown;
      return {
        path: location.pathname,
        name: current === text ? "" : text,
      };
    });
  };

  const isChildActive = (children) =>
    children?.some((child) => isPathActive(location.pathname, child.path));

  return (
    <aside
      className={`Sidebar ${isCollapsed ? "collapsed" : ""} ${
        isMobileOpen ? "mobile-open" : ""
      }`}
    >
      <div className="Sidebar-sheen" />

      {/* LOGO */}
      <div className="Sidebar-logo">
        <div className="Sidebar-logo-iconWrap">
          <img
            src={BRAND_LOGO}
            alt={`${BRAND_NAME} logo`}
            className="Sidebar-logo-img"
          />
        </div>

        {showText && (
          <div className="Sidebar-logo-text-group">
            <span className="Sidebar-logo-text">{BRAND_NAME}</span>
            <span className="Sidebar-logo-tagline">Admin Panel</span>
          </div>
        )}

        {isMobileOpen && (
          <button
            type="button"
            className="Sidebar-close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <FiX size={20} />
          </button>
        )}
      </div>

      {/* NAVIGATION */}
      <nav className="Sidebar-nav">
        {menuItems.map((item, index) => {
          // SECTION LABEL
          if (item.type === "section") {
            return showText ? (
              <span key={`section-${index}`} className="Sidebar-section-label">
                {item.text}
              </span>
            ) : (
              <span
                key={`section-${index}`}
                className="Sidebar-section-divider"
              />
            );
          }

          // DROPDOWN MENU
          if (item.type === "dropdown") {
            const isOpen = showText && openDropdown === item.text;
            const isActive = isChildActive(item.children);

            return (
              <div
                key={item.text}
                className={`Sidebar-dropdown-wrapper ${
                  isOpen ? "is-open" : ""
                }`}
              >
                <button
                  type="button"
                  className={`Sidebar-link Sidebar-dropdown-toggle ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => handleDropdownToggle(item.text)}
                  title={!showText ? item.text : undefined}
                  aria-expanded={isOpen}
                >
                  <span className="Sidebar-icon">{item.icon}</span>

                  {showText && (
                    <>
                      <span className="Sidebar-text">{item.text}</span>
                      <FiChevronDown
                        size={16}
                        className={`Sidebar-chevron ${isOpen ? "rotated" : ""}`}
                      />
                    </>
                  )}
                </button>

                {/* SUBMENU (always rendered so it can animate smoothly) */}
                {showText && (
                  <div className="Sidebar-submenu-wrap" aria-hidden={!isOpen}>
                    <div className="Sidebar-submenu">
                      <div className="Sidebar-submenu-inner">
                        {item.children.map((child, i) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            end
                            tabIndex={isOpen ? 0 : -1}
                            onClick={handleNavClick}
                            style={{ "--i": i }}
                            className={({ isActive }) =>
                              `Sidebar-submenu-link ${isActive ? "active" : ""}`
                            }
                          >
                            {child.icon}
                            <span>{child.text}</span>
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          // NORMAL MENU
          return (
            <NavLink
              key={item.text}
              to={item.path}
              end={item.path === "/"}
              title={!showText ? item.text : undefined}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `Sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="Sidebar-icon">{item.icon}</span>
              {showText && <span className="Sidebar-text">{item.text}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* FOOTER */}
      {showText && (
        <div className="Sidebar-footer">
          <span className="Sidebar-footer-brand">{BRAND_NAME}</span>
          <span className="Sidebar-footer-copy">© 2026 All rights reserved</span>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;