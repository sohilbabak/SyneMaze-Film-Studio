"use client";

import {
  ArrowRight,
  CircleAlert,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { hasBrief } from "@/lib/brief";
import { useT } from "@/lib/i18n/client";

// The documented development accounts of the local seed. Credentials, not UI copy.
const ACCOUNTS = [
  {
    role: "creator",
    email: "creator@synemaze.local",
    password: "creator-demo",
  },
  {
    role: "reviewer",
    email: "reviewer@synemaze.local",
    password: "reviewer-demo",
  },
  { role: "admin", email: "admin@synemaze.local", password: "admin-demo" },
] as const;

const FIRST = ACCOUNTS[0];

// sessionStorage is the client's alone: the server renders no brief line.
const subscribeNever = () => () => {};
const noBrief = () => false;

export function SignInForm(): React.JSX.Element {
  const t = useT().signIn;
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const [email, setEmail] = useState<string>(FIRST.email);
  const [password, setPassword] = useState<string>(FIRST.password);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const briefWaiting = useSyncExternalStore(subscribeNever, hasBrief, noBrief);

  function choose(index: number) {
    const account = ACCOUNTS[index] ?? FIRST;
    setSelected(index);
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  }

  // Arrow keys move through the roles and select as they go; Tab leaves the list.
  function onTabKey(event: React.KeyboardEvent, index: number) {
    const last = ACCOUNTS.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/sign-in", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        window.location.assign("/studio");
        return;
      }
      const body = (await response.json()) as { error?: { message?: string } };
      setError(body.error?.message ?? t.failed);
    } catch {
      // The server is unreachable or answered with something that is not JSON.
      setError(t.failed);
    }
    setBusy(false);
  }

  return (
    <div className="si-card">
      <header className="si-card__head">
        <p className="ui-eyebrow">{t.eyebrow}</p>
        <h1 className="si-card__title">{t.title}</h1>
        {briefWaiting && <p className="si-card__brief">{t.briefWaiting}</p>}
        <p className="si-card__body">{t.body}</p>
      </header>
      <div className="si-roles" role="tablist" aria-label={t.rolesLabel}>
        {ACCOUNTS.map((account, index) => (
          <button
            key={account.role}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            className="si-role"
            aria-selected={selected === index}
            aria-controls={`${id}-panel`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => choose(index)}
            onKeyDown={(event) => onTabKey(event, index)}
          >
            <span className="si-role__name">{t.roles[account.role].label}</span>
            <span className="si-role__desc">{t.roles[account.role].desc}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${selected}`}
      >
        <form
          className="si-form"
          onSubmit={submit}
          method="post"
          action="/api/auth/sign-in-form"
        >
          <label className="ui-field">
            <span className="ui-field__label">{t.email}</span>
            <input
              className="ui-input"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <div className="ui-field">
            <label className="ui-field__label" htmlFor={`${id}-password`}>
              {t.password}
            </label>
            <div className="si-password">
              <input
                id={`${id}-password`}
                className="ui-input si-password__input"
                name="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="ui-button ui-button--ghost ui-button--icon si-password__toggle"
                onClick={() => setShow(!show)}
                aria-label={show ? t.hidePassword : t.showPassword}
              >
                {show ? (
                  <EyeOff aria-hidden="true" />
                ) : (
                  <Eye aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
          {error && (
            <p className="ui-field__error" role="alert">
              <CircleAlert aria-hidden="true" />
              {error}
            </p>
          )}
          <button
            type="submit"
            className="ui-button ui-button--primary si-form__submit"
            disabled={busy}
            aria-busy={busy}
          >
            {t.submit}
            {busy ? (
              <LoaderCircle className="ui-spin" aria-hidden="true" />
            ) : (
              <ArrowRight aria-hidden="true" />
            )}
          </button>
        </form>
      </div>
      <p className="si-card__note">{t.note}</p>
    </div>
  );
}
