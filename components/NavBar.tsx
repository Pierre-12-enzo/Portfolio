"use client";

import clsx from "clsx";
import React, { useState } from "react";
import { Content, KeyTextField, asLink } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import Link from "next/link";
import Button from "./Button";
import { usePathname } from "next/navigation";
import styles from "./NavBar.module.css";

export default function NavBar({
  settings,
}: {
  settings: Content.SettingsDocument;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      <div className="rounded-b-lg bg-slate-50 px-4 py-2 lg:m-4 lg:rounded-xl">
        <div className="flex items-center justify-between gap-4">
          <NameLogo name={settings.data.name} />
          <button
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Open menu"
            type="button"
            className="block p-2 text-2xl text-slate-800 lg:hidden"
            onClick={() => setOpen(true)}
          >
            <i className="pi pi-bars" aria-hidden="true" />
          </button>
          <DesktopMenu settings={settings} pathname={pathname} />
        </div>
        <div
          id="mobile-navigation"
          aria-hidden={!open}
          inert={!open}
          className={clsx(
            styles.mobileMenu,
            "fixed inset-0 z-50 overflow-y-auto bg-slate-50 px-4 pt-14 pb-6 lg:hidden",
            !open && "pointer-events-none",
          )}
          data-open={open}
        >
          <button
            aria-label="Close menu"
            type="button"
            className="absolute right-4 top-3 block p-2 text-2xl text-slate-800"
            onClick={() => setOpen(false)}
          >
            <i className="pi pi-times" aria-hidden="true" />
          </button>
          <ul className="flex flex-col items-end gap-4">
            {settings.data.nav_item.map(({ link, label }, index) => (
              <li key={index}>
                <PrismicNextLink
                  className="group relative block overflow-hidden rounded px-3 text-3xl font-bold text-slate-900"
                  field={link}
                  onClick={() => setOpen(false)}
                  aria-current={
                    isActiveLink(pathname, asLink(link))
                      ? "page"
                      : undefined
                  }
                >
                  <span
                    className={clsx(
                      "absolute inset-0 z-0 h-full rounded bg-yellow-300 transition-transform duration-300 ease-in-out group-hover:translate-y-0",
                      isActiveLink(pathname, asLink(link))
                        ? "translate-y-6"
                        : "translate-y-full",
                    )}
                  />
                  <span className="relative">{label}</span>
                </PrismicNextLink>
              </li>
            ))}
            <li onClick={() => setOpen(false)}>
              <Button
                linkField={settings.data.cta_link}
                label={settings.data.cta_label}
              />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function NameLogo({ name }: { name: KeyTextField }) {
  return (
    <Link
      href="/"
      aria-label="Home page"
      className="text-xl font-extrabold tracking-tighter text-slate-900"
    >
      {name}
    </Link>
  );
}

function DesktopMenu({
  settings,
  pathname,
}: {
  settings: Content.SettingsDocument;
  pathname: string;
}) {
  return (
    <ul className="relative hidden flex-row items-center gap-1 bg-transparent py-0 lg:flex">
      {settings.data.nav_item.map(({ link, label }, index) => (
        <React.Fragment key={index}>
          <li>
            <PrismicNextLink
              className={clsx(
                "group relative block overflow-hidden rounded px-3 py-1 text-base font-bold text-slate-900",
              )}
              field={link}
              aria-current={
                isActiveLink(pathname, asLink(link)) ? "page" : undefined
              }
            >
              <span
                className={clsx(
                  "absolute inset-0 z-0 h-full rounded bg-yellow-300 transition-transform  duration-300 ease-in-out group-hover:translate-y-0",
                  isActiveLink(pathname, asLink(link))
                    ? "translate-y-6"
                    : "translate-y-8",
                )}
              />
              <span className="relative">{label}</span>
            </PrismicNextLink>
          </li>
          {index < settings.data.nav_item.length - 1 && (
            <li
              className="text-4xl font-thin leading-[0] text-slate-400"
              aria-hidden="true"
            >
              /
            </li>
          )}
        </React.Fragment>
      ))}
      <li>
        <Button
          linkField={settings.data.cta_link}
          label={settings.data.cta_label}
          className="ml-3"
        />
      </li>
    </ul>
  );
}

function isActiveLink(pathname: string, href: ReturnType<typeof asLink>) {
  return typeof href === "string" && (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)));
}