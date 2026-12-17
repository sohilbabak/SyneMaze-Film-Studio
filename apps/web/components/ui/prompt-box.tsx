"use client";

import {
  ArrowRight,
  CircleAlert,
  Clapperboard,
  Drama,
  Info,
  Megaphone,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import {
  BRIEF_MAX,
  PROJECT_TYPES,
  normalizeBrief,
  saveBrief,
  type ProjectType,
} from "@/lib/brief";
import { useT } from "@/lib/i18n/client";

const TYPE_ICONS: Record<ProjectType, LucideIcon> = {
  film: Clapperboard,
  short_drama: Drama,
  branded_content: Megaphone,
  social_video: Smartphone,
};

// A brief intake, not a generator: it stores the text and type, then opens the next step.
export function PromptBox(props: {
  variant: "landing" | "studio";
  // Where a brief goes; by default sign-in (landing) or the wizard (studio).
  href?: string;
}): React.JSX.Element {
  const t = useT().common;
  const router = useRouter();
  const id = useId();
  const input = useRef<HTMLTextAreaElement>(null);
  const [type, setType] = useState<ProjectType>("film");
  const [text, setText] = useState("");
  const [showEmptyHint, setShowEmptyHint] = useState(false);
  const showCount = text.length >= BRIEF_MAX - 100;
  // Screen readers hear the limit twice: once at 90% and once when it is reached. The text
  // below changes only then, so the live region stays quiet while typing.
  const limitNote =
    text.length >= BRIEF_MAX
      ? t.prompt.limitReached(BRIEF_MAX)
      : text.length >= BRIEF_MAX * 0.9
        ? t.prompt.limitNear(BRIEF_MAX)
        : "";

  function submit() {
    const brief = normalizeBrief(text, type);
    if (!brief) {
      setShowEmptyHint(true);
      input.current?.focus();
      return;
    }
    saveBrief(brief);
    router.push(
      props.href ?? (props.variant === "landing" ? "/sign-in" : "/studio/new"),
    );
  }

  return (
    <form
      className={
        props.variant === "landing" ? "ui-prompt ui-prompt--landing" : "ui-prompt"
      }
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <div className="ui-prompt__box">
        {/* A single choice, not a tab interface: a named group of pressed-state buttons.
            Every button is in the Tab order, so Tab, Enter and Space alone can pick a type. */}
        <div
          className="ui-tabs ui-prompt__types"
          role="group"
          aria-label={t.prompt.typeLabel}
        >
          {PROJECT_TYPES.map((value) => {
            const Icon = TYPE_ICONS[value];
            return (
              <button
                key={value}
                type="button"
                aria-pressed={value === type}
                className="ui-tab ui-prompt__type"
                onClick={() => setType(value)}
              >
                <Icon aria-hidden="true" />
                {t.projectTypes[value].label}
              </button>
            );
          })}
        </div>
        <label className="ui-visually-hidden" htmlFor={`${id}-input`}>
          {t.prompt.label}
        </label>
        <textarea
          ref={input}
          id={`${id}-input`}
          className="ui-prompt__input"
          rows={3}
          maxLength={BRIEF_MAX}
          placeholder={t.prompt.placeholder}
          aria-describedby={`${id}-hint ${id}-note${showCount ? ` ${id}-count` : ""}`}
          aria-invalid={showEmptyHint}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setShowEmptyHint(false);
          }}
          onKeyDown={(event) => {
            // Enter starts the project; Shift+Enter and an open IME composition keep typing.
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              submit();
            }
          }}
        />
        <div className="ui-prompt__bar">
          <p
            id={`${id}-hint`}
            className={
              showEmptyHint
                ? "ui-prompt__hint ui-prompt__hint--error"
                : "ui-prompt__hint"
            }
            aria-live="polite"
          >
            {showEmptyHint && <CircleAlert aria-hidden="true" />}
            {showEmptyHint ? t.prompt.emptyHint : t.prompt.hint}
          </p>
          {showCount && (
            <span id={`${id}-count`} className="ui-prompt__count">
              {t.prompt.count(text.length, BRIEF_MAX)}
            </span>
          )}
          <span className="ui-visually-hidden" role="status">
            {limitNote}
          </span>
          <button type="submit" className="ui-button ui-button--primary">
            {t.prompt.submit}
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="ui-prompt__examples">
        <span className="ui-prompt__examples-label">
          {t.prompt.examplesLabel}
        </span>
        {t.prompt.examples.map((example, index) => (
          <button
            key={index}
            type="button"
            className="ui-chip"
            onClick={() => {
              setText(example.text);
              setShowEmptyHint(false);
              input.current?.focus();
            }}
          >
            {example.label}
          </button>
        ))}
      </div>
      <p id={`${id}-note`} className="ui-prompt__note">
        <Info aria-hidden="true" />
        {/* A signed-in reviewer's brief goes to the studio home, not the wizard (app/page.tsx). */}
        {props.href === "/studio" ? t.prompt.studioNote : t.prompt.demoNote}
      </p>
    </form>
  );
}
