"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Adjust these timings to change how long the brand holds and how slowly the curtain lifts.
const INTRO_HOLD_MS = 900;
const CURTAIN_LIFT_MS = 2400;
const SKIP_LIFT_MS = 650;
const SESSION_KEY = "mytras-curtain-intro-seen";

export function SplashIntro() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLifting, setIsLifting] = useState(false);
  const [isSkipping, setIsSkipping] = useState(false);
  const liftTimerRef = useRef(0);
  const removeTimerRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hasSeenIntro = false;
    try {
      hasSeenIntro = window.sessionStorage.getItem(SESSION_KEY) === "true";
    } catch (error) {
      console.error("Unable to check the MYTRAS intro session state.", error);
    }

    if (hasSeenIntro) return;

    try {
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch (error) {
      console.error("Unable to save the MYTRAS intro session state.", error);
    }

    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    liftTimerRef.current = window.setTimeout(() => setIsLifting(true), INTRO_HOLD_MS);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSkipping(true);
        setIsLifting(true);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(liftTimerRef.current);
      window.clearTimeout(removeTimerRef.current);
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isLifting) return;

    removeTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, isSkipping ? SKIP_LIFT_MS : CURTAIN_LIFT_MS);

    return () => window.clearTimeout(removeTimerRef.current);
  }, [isLifting, isSkipping]);

  if (!isVisible) return null;

  return (
    <div
      id="mytras-intro"
      className={`mytras-curtain-intro${isLifting ? " is-lifting" : ""}${isSkipping ? " is-skipping" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="MYTRAS Design Studio introduction"
    >
      <div className="intro-curtain">
        <div aria-hidden="true" className="intro-curtain-texture" />
        <div className="intro-content">
          <Image
            alt="MYTRAS Design Studio"
            className="intro-brand-logo"
            height={320}
            loading="eager"
            sizes="(max-width: 640px) 208px, 288px"
            src="/logo.png"
            width={320}
          />
          <span aria-hidden="true" className="intro-brand-rule" />
          <p className="intro-brand-caption">COIMBATORE</p>
        </div>
      </div>
      <button
        autoFocus
        className="intro-skip"
        onClick={() => {
          setIsSkipping(true);
          setIsLifting(true);
        }}
        type="button"
      >
        Skip
      </button>
    </div>
  );
}