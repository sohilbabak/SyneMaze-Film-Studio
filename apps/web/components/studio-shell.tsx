"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  FlaskConical,
  FolderKanban,
  HeartPulse,
  House,
  LogOut,
  Menu,
  Plus,
  Signpost,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/brand";
import { LocaleSwitch } from "@/components/ui/locale-switch";
import { DEMO_LANG, scenes } from "@/lib/demo-data";
import { useT } from "@/lib/i18n/client";

// The guide's note is on Shot 02B, in scene 2: the scene's English title follows the message.
const NOTE_SCENE = scenes.find((scene) => scene.number === 2)?.title;

type User = {
  id: string;
  name: string;
  role: "creator" | "reviewer" | "admin";
};

// The two layers that sit over the page: the nav drawer (below 64rem) and the guide panel.
type Overlay = "nav" | "guide";

export function StudioShell({
  user,
  projects,
  openNotes,
  sampleId,
  children,
}: {
  user: User;
  // The projects this user may see, for the breadcrumb; filtered on the server.
  projects: readonly { id: string; title: string }[];
  // The guide's review notes on the sample production, and that project's id.
  openNotes: number;
  sampleId: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const t = useT().shell;
  const [open, setOpen] = useState<Overlay | null>(null);
  const lastOpen = useRef<Overlay | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const guideButton = useRef<HTMLButtonElement>(null);
  const navClose = useRef<HTMLButtonElement>(null);
  const guideClose = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      // Closed: focus goes back to the control that opened the layer.
      if (lastOpen.current === "nav") menuButton.current?.focus();
      if (lastOpen.current === "guide") guideButton.current?.focus();
      lastOpen.current = null;
      return;
    }
    lastOpen.current = open;
    // The page behind is inert while a layer is open, so focus moves into the layer. The
    // root layout's skip link sits outside the shell, so it is made inert here as well.
    (open === "nav" ? navClose : guideClose).current?.focus();
    const skipLink = document.querySelector<HTMLElement>(".ui-skip-link");
    if (skipLink) skipLink.inert = true;
    // And it must not scroll. Where a scrollbar takes up room, its gutter is kept, so the
    // page does not jump sideways; a page without one must not gain a gutter.
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    if (window.innerWidth > root.clientWidth)
      root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    // The drawer only exists below 64rem (shell.css): close it when the window grows past that.
    const narrow = window.matchMedia("(max-width: 64rem)");
    const onResize = () => {
      if (open !== "nav" || narrow.matches) return;
      // The menu button and the drawer's close button are hidden at this width, so focus
      // does not go back to the menu button. If it sat on the close button it moves to the
      // first link of the sidebar, which is now a plain column.
      lastOpen.current = null;
      const sidebar = navClose.current?.closest("aside");
      const focused = document.activeElement;
      if (focused === navClose.current || !sidebar?.contains(focused))
        sidebar?.querySelector("a")?.focus();
      setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    narrow.addEventListener("change", onResize);
    return () => {
      if (skipLink) skipLink.inert = false;
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
      document.removeEventListener("keydown", onKey);
      narrow.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(null);
  const onProjects =
    pathname === "/studio/projects" || pathname.startsWith("/studio/projects/");
  const isAdmin = user.role === "admin";
  // current: this item's section is open. Only an exact match is the current page; Projects
  // is only the section of a project page ("true", not "page").
  const nav = [
    {
      href: "/studio",
      label: t.home,
      icon: House,
      current: pathname === "/studio",
    },
    {
      href: "/studio/projects",
      label: t.projects,
      icon: FolderKanban,
      current: onProjects,
    },
    ...(isAdmin
      ? [
          {
            href: "/studio/admin",
            label: t.admin,
            icon: HeartPulse,
            current: pathname === "/studio/admin",
          },
        ]
      : []),
  ];

  const projectId = pathname.match(/^\/studio\/projects\/([^/]+)/)?.[1];
  // A reviewer is shown the title of the shared project only, also on a not-found page.
  const project = projects.find((item) => item.id === projectId);
  const trail = [{ label: t.studio, href: "/studio" }];
  if (onProjects) trail.push({ label: t.projects, href: "/studio/projects" });
  else if (pathname === "/studio/new" && user.role !== "reviewer")
    trail.push({ label: t.newProject, href: pathname });
  else if (isAdmin && pathname === "/studio/admin")
    trail.push({ label: t.admin, href: pathname });
  if (project) trail.push({ label: project.title, href: pathname });
  const here = trail.pop();

  async function signOut() {
    await fetch("/api/auth/sign-out", { method: "POST" });
    window.location.assign("/");
  }

  return (
    <div className="sh-root">
      <aside
        className={
          open === "nav" ? "sh-sidebar sh-sidebar--open" : "sh-sidebar"
        }
        inert={open === "guide"}
      >
        <div className="sh-sidebar__inner">
          <div className="sh-sidebar__top">
            <Brand href="/studio" onClick={close} />
            <button
              ref={navClose}
              type="button"
              className="ui-button ui-button--ghost ui-button--icon sh-sidebar__close"
              aria-label={t.closeNav}
              onClick={close}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          {/* A reviewer comments and approves; starting a production is the creator's job. */}
          {user.role !== "reviewer" && (
            <Link
              className="ui-button ui-button--secondary sh-sidebar__new"
              href="/studio/new"
              onClick={close}
            >
              <Plus aria-hidden="true" />
              {t.newProject}
            </Link>
          )}
          <nav className="sh-nav" aria-label={t.navLabel}>
            {nav.map((item) => (
              <Link
                key={item.href}
                className="sh-nav__link"
                href={item.href}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : item.current
                      ? "true"
                      : undefined
                }
                onClick={close}
              >
                <item.icon className="sh-nav__icon" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="sh-sidebar__foot">
            <p className="sh-offline">
              <FlaskConical className="sh-offline__icon" aria-hidden="true" />
              <span className="sh-offline__text">
                <span className="sh-offline__title">{t.offline.title}</span>
                <span>{t.offline.body}</span>
              </span>
            </p>
            <div className="sh-user">
              <span className="sh-user__avatar" aria-hidden="true">
                {user.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <span className="sh-user__text">
                <span className="sh-user__name">{user.name}</span>
                <span className="sh-user__role">{t.roles[user.role]}</span>
              </span>
              <button
                type="button"
                className="ui-button ui-button--ghost ui-button--icon"
                aria-label={t.signOut}
                title={t.signOut}
                onClick={signOut}
              >
                <LogOut aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      <div className="sh-main" inert={open !== null}>
        <header className="sh-topbar">
          <button
            ref={menuButton}
            type="button"
            className="ui-button ui-button--ghost ui-button--icon sh-topbar__menu"
            aria-label={t.openNav}
            aria-expanded={open === "nav"}
            onClick={() => setOpen("nav")}
          >
            <Menu aria-hidden="true" />
          </button>
          <nav className="sh-crumbs" aria-label={t.breadcrumb}>
            <ol className="sh-crumbs__list">
              {trail.map((crumb) => (
                <li key={crumb.href} className="sh-crumbs__item">
                  <Link className="sh-crumbs__link" href={crumb.href}>
                    {crumb.label}
                  </Link>
                </li>
              ))}
              <li className="sh-crumbs__item sh-crumbs__item--here">
                {/* One current marker per nav landmark: the sidebar marks the section, the
                    workspace tabs the section page, the breadcrumb where you are. */}
                <span className="sh-crumbs__here" aria-current="page">
                  {here?.label}
                </span>
              </li>
            </ol>
          </nav>
          <div className="sh-topbar__actions">
            <LocaleSwitch />
            <button
              ref={guideButton}
              type="button"
              className="ui-button ui-button--ghost ui-button--sm sh-topbar__guide"
              aria-label={t.assistant}
              aria-haspopup="dialog"
              aria-expanded={open === "guide"}
              onClick={() => setOpen("guide")}
            >
              <Signpost aria-hidden="true" />
              <span className="sh-topbar__guide-label">{t.assistant}</span>
            </button>
          </div>
        </header>
        <main id="main" className="sh-canvas">
          {children}
        </main>
      </div>

      {open && (
        <div className="ui-backdrop" aria-hidden="true" onClick={close} />
      )}
      {open === "guide" && (
        <div
          className="sh-guide"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sh-guide-title"
        >
          <header className="sh-guide__head">
            <h2 className="sh-guide__title" id="sh-guide-title">
              {t.assistant}
            </h2>
            <button
              ref={guideClose}
              type="button"
              className="ui-button ui-button--ghost ui-button--icon"
              aria-label={t.closeGuide}
              onClick={close}
            >
              <X aria-hidden="true" />
            </button>
          </header>
          <div className="ui-stack sh-guide__body">
            <p className="ui-eyebrow">
              {/* One flex item, so the title follows the label after a plain space. The title
                  is English: under lang="tr", uppercase would turn its i into İ. */}
              <span>
                {t.guide.eyebrow}{" "}
                <span lang={DEMO_LANG}>
                  {projects.find((project) => project.id === sampleId)?.title}
                </span>
              </span>
            </p>
            <h3>{t.guide.title}</h3>
            <p className="sh-guide__text">{t.guide.body}</p>
            <div className="ui-card ui-stack sh-guide__note">
              <p className="sh-guide__note-title">
                {t.guide.notes(openNotes)}
              </p>
              <p className="sh-guide__text">
                {t.guide.notesMeta} <span lang={DEMO_LANG}>{NOTE_SCENE}</span>
              </p>
              <Link
                className="ui-button ui-button--secondary"
                href={`/studio/projects/${sampleId}/production`}
                onClick={close}
              >
                {t.guide.open}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="sh-guide__boundary">
              <p className="sh-guide__note-title">{t.guide.boundaryTitle}</p>
              <p className="sh-guide__text">{t.guide.boundaryBody}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
