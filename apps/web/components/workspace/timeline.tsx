"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import {
  AudioLines,
  Captions,
  CircleCheck,
  Layers3,
  LoaderCircle,
  Pause,
  Play,
  SkipBack,
  Video,
} from "lucide-react";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageTitle } from "@/components/ui/page-title";
import { ProvenanceBadge } from "@/components/ui/provenance-badge";
import {
  DEMO_LANG,
  demoProject,
  initialShots,
  timelineRevision,
  timelineTracks,
} from "@/lib/demo-data";
import { formatNumber, type Locale } from "@/lib/i18n";
import { useLocale, useT } from "@/lib/i18n/client";
import { shotSlot } from "@/lib/media";

type Track = (typeof timelineTracks)[number];
type Clip = Track["items"][number];
type ClipSettings = {
  transition: "cut" | "crossfade";
  volume: number;
  muted: boolean;
};

const TOTAL = demoProject.durationTarget;
const REVISION = timelineRevision;
const TICKS = [0, 5, 10, 15, 20, 25, 30, 35, 40];
const DEFAULTS: ClipSettings = { transition: "cut", volume: 100, muted: false };
const ICONS = {
  video: Video,
  overlay: Layers3,
  audio: AudioLines,
  caption: Captions,
} as const;
const videoTrack = timelineTracks.find((track) => track.kind === "video")!;
const FIRST_CLIP = "02A";

const startOf = (clip: Clip) => (clip.start * TOTAL) / 100;
const lengthOf = (clip: Clip) => (clip.width * TOTAL) / 100;
const shotOf = (clip: Clip) =>
  initialShots.find((shot) => shot.code === clip.label);
const round = (value: number) => Math.round(value * 10) / 10;
// The first tenth of a second at or after the clip's start, so a seek lands inside the clip.
const seekOf = (clip: Clip) => Math.ceil(startOf(clip) * 10) / 10;

// Playback state in one reducer, so reaching the end also stops playback.
type Transport = { time: number; playing: boolean };
type TransportAction =
  | { type: "tick"; step: number }
  | { type: "seek"; time: number }
  | { type: "toggle" };

function transport(state: Transport, action: TransportAction): Transport {
  if (action.type === "seek") return { ...state, time: action.time };
  if (action.type === "toggle") {
    if (state.playing) return { ...state, playing: false };
    return { time: state.time >= TOTAL ? 0 : state.time, playing: true };
  }
  const time = Math.min(TOTAL, round(state.time + action.step));
  return { time, playing: state.playing && time < TOTAL };
}

// 18.25 -> "00:18.3" ("00:18,3" in Turkish)
function clock(seconds: number, locale: Locale) {
  const minutes = Math.floor(seconds / 60);
  const rest = formatNumber(locale, seconds - minutes * 60, 1).padStart(4, "0");
  return `${String(minutes).padStart(2, "0")}:${rest}`;
}

// readOnly: a reviewer can play and inspect the cut but not change a clip (UI only).
export function Timeline({ readOnly }: { readOnly: boolean }) {
  const t = useT();
  const m = t.timeline;
  const locked = readOnly ? t.common.reviewerLocked : undefined;
  const { locale } = useLocale();
  const timecode = (seconds: number) => clock(seconds, locale);
  // The page opens on the shot under review, with the playhead at its start.
  const [{ time, playing }, dispatch] = useReducer(transport, null, () => ({
    time: seekOf(videoTrack.items.find((clip) => clip.label === FIRST_CLIP)!),
    playing: false,
  }));
  const seek = (to: number) => dispatch({ type: "seek", time: to });
  const [selected, setSelected] = useState(FIRST_CLIP);
  const [settings, setSettings] = useState<Record<string, ClipSettings>>({});
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  useEffect(() => {
    if (!playing) return;
    // With reduced motion the playhead steps once a second instead of gliding.
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const step = reduce ? 1 : 0.1;
    const id = window.setInterval(
      () => dispatch({ type: "tick", step }),
      step * 1000,
    );
    return () => window.clearInterval(id);
  }, [playing]);

  // The last video clip that has started: after the final clip ends, its still holds.
  const onScreen =
    [...videoTrack.items].reverse().find((clip) => startOf(clip) <= time) ??
    videoTrack.items[0]!;
  const screenShot = shotOf(onScreen)!;

  const track = timelineTracks.find((item) =>
    item.items.some((clip) => clip.label === selected),
  )!;
  const clip = track.items.find((item) => item.label === selected)!;
  const clipShot = track.kind === "video" ? shotOf(clip) : undefined;
  const clipSettings = settings[clip.label] ?? DEFAULTS;
  const TrackIcon = ICONS[track.kind as keyof typeof ICONS];

  // The caption clip is worded in the interface language; every other clip by its English name.
  const nameOf = (item: Clip) =>
    "cues" in item ? m.captionCues(item.cues, item.lang) : item.label;
  const titleOf = (item: Clip, kind: string) => {
    const shot = kind === "video" ? shotOf(item) : undefined;
    return shot ? m.shotTitle(shot.code, shot.title) : nameOf(item);
  };

  function pick(item: Clip) {
    setSelected(item.label);
    seek(seekOf(item));
  }

  function change(patch: Partial<ClipSettings>) {
    setSettings((all) => ({
      ...all,
      [clip.label]: { ...clipSettings, ...patch },
    }));
    setSaving(true);
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => setSaving(false), 650);
  }

  return (
    <div className="tl-page ui-container">
      <PageTitle
        eyebrow={m.eyebrow}
        title={m.title(REVISION)}
        body={m.body}
        actions={
          <p className="tl-save" role="status" aria-live="polite">
            {saving ? (
              <LoaderCircle
                className="tl-save__icon ui-spin"
                aria-hidden="true"
              />
            ) : (
              <CircleCheck
                className="tl-save__icon tl-save__icon--ok"
                aria-hidden="true"
              />
            )}
            {saving ? m.saving : m.saved}
          </p>
        }
      />

      <div className="tl-layout">
        <section className="tl-preview" aria-label={m.preview}>
          <MediaFrame
            slot={shotSlot(screenShot.id)}
            priority
            scrim
            sizes="(max-width: 64rem) 100vw, 60vw"
            className="tl-preview__frame"
          >
            <span className="tl-preview__title">
              {m.shotTitle(screenShot.code, screenShot.title)}
            </span>
          </MediaFrame>
          <div className="tl-transport">
            <button
              type="button"
              className="ui-button ui-button--primary tl-transport__play"
              onClick={() => dispatch({ type: "toggle" })}
            >
              {playing ? (
                <Pause aria-hidden="true" />
              ) : (
                <Play aria-hidden="true" />
              )}
              {playing ? m.pause : m.play}
            </button>
            <button
              type="button"
              className="ui-button ui-button--secondary ui-button--icon"
              aria-label={m.toStart}
              title={m.toStart}
              onClick={() => seek(0)}
            >
              <SkipBack aria-hidden="true" />
            </button>
            <p className="tl-transport__time">
              {m.position(timecode(time), timecode(TOTAL))}
            </p>
          </div>
        </section>

        <section className="tl-editor" aria-label={m.tracks}>
          <div
            className="tl-editor__inner"
            style={{ "--tl-at": time / TOTAL } as React.CSSProperties}
          >
            <div className="tl-ruler">
              <span className="tl-ruler__now">{timecode(time)}</span>
              <div className="tl-ruler__scale">
                {TICKS.map((tick) => (
                  <span
                    key={tick}
                    className="tl-ruler__tick"
                    style={{ left: `${(tick / TOTAL) * 100}%` }}
                    aria-hidden="true"
                  >
                    {timecode(tick).slice(0, 5)}
                  </span>
                ))}
                <input
                  type="range"
                  className="tl-scrub"
                  min={0}
                  max={TOTAL}
                  step={0.1}
                  value={time}
                  aria-label={m.playhead}
                  aria-valuetext={m.playheadAt(timecode(time), timecode(TOTAL))}
                  onChange={(event) => seek(Number(event.target.value))}
                />
              </div>
            </div>

            {timelineTracks.map((item) => {
              const Icon = ICONS[item.kind as keyof typeof ICONS];
              const video = item.kind === "video";
              return (
                <div
                  key={item.key}
                  className="tl-track"
                  role="group"
                  aria-label={m.trackNames[item.key]}
                >
                  <div className="tl-track__head">
                    <Icon className="tl-track__icon" aria-hidden="true" />
                    <span className="tl-track__name">
                      {m.trackNames[item.key]}
                    </span>
                    <span className="tl-track__count">
                      {m.items(item.items.length)}
                    </span>
                    {video && (
                      <ProvenanceBadge
                        kind="mock"
                        className="tl-track__badge"
                      />
                    )}
                  </div>
                  <div
                    className={
                      video
                        ? "tl-track__lane tl-track__lane--video"
                        : "tl-track__lane"
                    }
                  >
                    {item.items.map((entry) => {
                      const shot = video ? shotOf(entry) : undefined;
                      return (
                        <button
                          key={entry.label}
                          type="button"
                          // Overlay clips keep the base look: no modifier.
                          className={
                            item.kind === "overlay"
                              ? "tl-clip"
                              : `tl-clip tl-clip--${item.kind}`
                          }
                          style={{
                            left: `${entry.start}%`,
                            width: `${entry.width}%`,
                          }}
                          aria-pressed={entry.label === selected}
                          aria-label={
                            shot ? titleOf(entry, item.kind) : undefined
                          }
                          onClick={() => pick(entry)}
                        >
                          {shot && (
                            <MediaFrame
                              slot={shotSlot(shot.id)}
                              badge={false}
                              decorative
                              sizes="10rem"
                              className="tl-clip__thumb"
                            />
                          )}
                          <span
                            className="tl-clip__label"
                            lang={"cues" in entry ? undefined : DEMO_LANG}
                          >
                            {nameOf(entry)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <span className="tl-playhead" aria-hidden="true" />
          </div>
        </section>

        <section
          className="tl-inspector ui-card"
          aria-labelledby="tl-inspector-title"
        >
          <p className="ui-eyebrow">{m.inspector}</p>
          <h3
            className="tl-inspector__title"
            id="tl-inspector-title"
            // A shot clip and the caption clip are titled in UI words; any other by its English name.
            lang={clipShot || "cues" in clip ? undefined : DEMO_LANG}
          >
            {titleOf(clip, track.kind)}
          </h3>
          <div className="ui-row">
            <span className="ui-badge">
              <TrackIcon aria-hidden="true" />
              {m.trackNames[track.key]}
            </span>
            {clipShot && <ProvenanceBadge kind="mock" />}
          </div>
          <dl className="tl-facts">
            <div className="tl-fact">
              <dt className="tl-fact__label">{m.facts.start}</dt>
              <dd className="tl-fact__value">{timecode(startOf(clip))}</dd>
            </div>
            <div className="tl-fact">
              <dt className="tl-fact__label">{m.facts.length}</dt>
              <dd className="tl-fact__value">
                {m.seconds(formatNumber(locale, lengthOf(clip), 1))}
              </dd>
            </div>
            <div className="tl-fact">
              <dt className="tl-fact__label">{m.facts.end}</dt>
              <dd className="tl-fact__value">
                {timecode(startOf(clip) + lengthOf(clip))}
              </dd>
            </div>
          </dl>
          {track.kind === "video" || track.kind === "audio" ? (
            <div className="tl-fields">
              {locked && <p className="tl-inspector__note">{locked}</p>}
              {track.kind === "video" && (
                <label className="ui-field">
                  <span className="ui-field__label">{m.transition}</span>
                  <select
                    className="ui-select"
                    disabled={readOnly}
                    title={locked}
                    value={clipSettings.transition}
                    onChange={(event) =>
                      change({
                        transition: event.target
                          .value as ClipSettings["transition"],
                      })
                    }
                  >
                    <option value="cut">{m.transitions.cut}</option>
                    <option value="crossfade">{m.transitions.crossfade}</option>
                  </select>
                </label>
              )}
              <label className="ui-field">
                <span className="tl-fields__row">
                  <span className="ui-field__label">{m.volume}</span>
                  <span className="tl-fields__value">
                    {m.volumeValue(
                      clipSettings.muted ? 0 : clipSettings.volume,
                    )}
                  </span>
                </span>
                <input
                  type="range"
                  className="tl-volume"
                  min={0}
                  max={100}
                  step={5}
                  value={clipSettings.volume}
                  disabled={readOnly || clipSettings.muted}
                  title={locked}
                  onChange={(event) =>
                    change({ volume: Number(event.target.value) })
                  }
                />
              </label>
              <label className="tl-check">
                <input
                  type="checkbox"
                  className="tl-check__box"
                  checked={clipSettings.muted}
                  disabled={readOnly}
                  title={locked}
                  onChange={(event) => change({ muted: event.target.checked })}
                />
                {m.mute}
              </label>
            </div>
          ) : (
            <p className="tl-inspector__note">{m.noSettings}</p>
          )}
        </section>
      </div>
    </div>
  );
}
