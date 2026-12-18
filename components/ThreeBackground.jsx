"use client";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useState } from "react";
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() { this.props.onFailure?.(); }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function ThreeBackground() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [staticFallback, setStaticFallback] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => {setReady(false);setStaticFallback(true);}, []);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const schedule = () => { timer = setTimeout(() => setEnabled(true), 2000); };
    const update = () => {
      clearTimeout(timer);
      window.removeEventListener("load", schedule);
      setEnabled(false);
      setReady(false);
      const constrained =
        navigator.hardwareConcurrency <= 2 ||
        (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
        navigator.connection?.saveData;
      setStaticFallback(Boolean(media.matches || constrained));
      if (!media.matches && !constrained) {
        if (document.readyState === "complete") schedule();
        else window.addEventListener("load", schedule, { once: true });
      }
    };
    update();
    media.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", schedule);
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <div className="scene-backdrop" data-scene-ready={ready} aria-hidden="true">
      <div className="smoke-atmosphere"><i /><i /><i /></div>
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      {staticFallback && <div className="scene-fallback">
        <img src="/images/hero/sculpture.webp" alt="" width="520" height="520" decoding="async" />
      </div>}
      {enabled && (
        <SceneBoundary onFailure={onFailure}>
          <Hero3D onReady={onReady} />
        </SceneBoundary>
      )}
    </div>
  );
}
