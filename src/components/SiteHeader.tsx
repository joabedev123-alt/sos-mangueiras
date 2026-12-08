"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { getPrimaryUnit, siteConfig } from "@/config/site";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const primary = getPrimaryUnit();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cities = siteConfig.units.map((u) => u.shortCity).join(" · ");

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setDesktopServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    const focusable = panelRef.current?.querySelector<HTMLElement>(
      "a, button, [tabindex]:not([tabindex='-1'])",
    );
    focusable?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!desktopServicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDesktopServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [desktopServicesOpen]);

  const closeMenu = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container py-2 d-flex flex-wrap gap-2 gap-md-3 justify-content-between align-items-center">
          <div className="d-flex flex-wrap gap-2 gap-md-3 align-items-center">
            <a href={`tel:${primary.phoneTel}`}>
              <i className="bi bi-telephone me-1" aria-hidden="true" />
              <span className="d-none d-sm-inline">Valparaíso · </span>
              {primary.phoneDisplay}
            </a>
            <span className="d-none d-md-inline">
              <i className="bi bi-geo-alt me-1" aria-hidden="true" />
              {cities}
            </span>
          </div>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-instagram me-1" aria-hidden="true" />
            <span className="d-none d-sm-inline">{siteConfig.instagram.label}</span>
            <span className="d-sm-none">Instagram</span>
          </a>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-sos" aria-label="Principal">
        <div className="container py-2">
          <Link className="brand-lockup" href="/">
            <Image
              src="/logo-sos.png"
              alt="SOS Mangueiras e Conexões"
              width={140}
              height={107}
              priority
              style={{ width: "auto", height: 52 }}
            />
            <span className="brand-text">
              <p className="brand-name">{siteConfig.name}</p>
              <p className="brand-tag">{siteConfig.tagline}</p>
            </span>
          </Link>

          <div className="d-flex d-lg-none align-items-center gap-2 ms-auto">
            <a
              className="btn btn-sos btn-sm px-2"
              href={generalWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Orçamento
            </a>
            <button
              ref={toggleRef}
              className="navbar-toggler border-0 text-warning"
              type="button"
              aria-controls={menuId}
              aria-expanded={open}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <i
                className={`bi ${open ? "bi-x-lg" : "bi-list"} fs-3`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="collapse navbar-collapse d-none d-lg-flex">
            <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-1">
              {siteConfig.nav.map((item) => {
                if ("children" in item && item.children) {
                  return (
                    <li
                      className="nav-item dropdown"
                      key={item.href}
                      onMouseEnter={() => setDesktopServicesOpen(true)}
                      onMouseLeave={() => setDesktopServicesOpen(false)}
                    >
                      <button
                        type="button"
                        className="nav-link dropdown-toggle btn btn-link border-0"
                        aria-current={
                          isActive(pathname, item.href) ? "page" : undefined
                        }
                        aria-expanded={desktopServicesOpen}
                        onClick={() => setDesktopServicesOpen((v) => !v)}
                      >
                        {item.label}
                      </button>
                      <ul
                        className={`dropdown-menu${desktopServicesOpen ? " show" : ""}`}
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              className="dropdown-item"
                              href={child.href}
                              aria-current={
                                pathname === child.href ? "page" : undefined
                              }
                              onClick={() => setDesktopServicesOpen(false)}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li className="nav-item" key={item.href}>
                    <Link
                      className="nav-link"
                      href={item.href}
                      aria-current={
                        isActive(pathname, item.href) ? "page" : undefined
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a
              className="btn btn-sos"
              href={generalWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </a>
          </div>
        </div>
      </nav>

      <div
        className={`offcanvas offcanvas-end offcanvas-sos ${open ? "show" : ""}`}
        tabIndex={-1}
        id={menuId}
        aria-labelledby={`${menuId}-label`}
        style={{ visibility: open ? "visible" : "hidden" }}
        aria-hidden={!open}
        ref={panelRef}
      >
        <div className="offcanvas-header border-bottom border-secondary">
          <h2 className="offcanvas-title h5 mb-0" id={`${menuId}-label`}>
            Menu
          </h2>
          <button
            type="button"
            className="btn-close"
            aria-label="Fechar menu"
            onClick={closeMenu}
          />
        </div>
        <div className="offcanvas-body d-flex flex-column gap-2">
          {siteConfig.nav.map((item) => {
            if ("children" in item && item.children) {
              return (
                <div key={item.href}>
                  <button
                    type="button"
                    className="btn btn-link text-start text-decoration-none text-light px-0 w-100 d-flex justify-content-between align-items-center"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    <span
                      aria-current={
                        isActive(pathname, item.href) ? "page" : undefined
                      }
                    >
                      {item.label}
                    </span>
                    <i
                      className={`bi ${servicesOpen ? "bi-chevron-up" : "bi-chevron-down"}`}
                      aria-hidden="true"
                    />
                  </button>
                  {servicesOpen ? (
                    <div className="ps-3 d-flex flex-column gap-2 pb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="text-decoration-none"
                          style={{ color: "rgba(247,246,242,0.88)" }}
                          aria-current={
                            pathname === child.href ? "page" : undefined
                          }
                          onClick={closeMenu}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="text-decoration-none py-1"
                style={{ color: "rgba(247,246,242,0.92)" }}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            className="btn btn-sos mt-3"
            href={generalWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Solicitar orçamento
          </a>
        </div>
      </div>
      {open ? (
        <div
          className="offcanvas-backdrop fade show"
          onClick={closeMenu}
          aria-hidden="true"
        />
      ) : null}
    </header>
  );
}
