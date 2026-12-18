import { useCallback, useEffect, useRef } from "react";

function useScrollEffect(setup: (scroll: typeof import("motion").scroll) => () => void) {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let active = true;
    async function update() {
      dispose?.();
      dispose = undefined;
      if (reduced.matches) return;
      const { scroll } = await import("motion");
      if (active && !reduced.matches && !dispose) dispose = setup(scroll);
    }
    update();
    reduced.addEventListener("change", update);
    return () => {
      active = false;
      reduced.removeEventListener("change", update);
      dispose?.();
    };
  }, [setup]);
}

export function BuildRibbon() {
  const ribbon = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useScrollEffect(useCallback((scroll: typeof import("motion").scroll) => {
      const strip = track.current!;
      const stop = scroll(progress => {
        strip.style.transform = `translate3d(${-34 * progress}vw,0,0)`;
      }, { target: ribbon.current!, offset: ["start end", "end start"] });
      return () => { stop(); strip.style.removeProperty("transform"); };
  }, []));
  return <div ref={ribbon} className="build-ribbon" aria-hidden="true">
    <div ref={track}>{[0, 1, 2].map(i =>
      <span key={i}>Design <b>✳</b> Build <b>✳</b> Evaluate <b>✳</b> Deploy <b>✳</b></span>
    )}</div>
  </div>;
}

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useScrollEffect(useCallback((scroll: typeof import("motion").scroll) => {
    const line = bar.current!;
    const stop = scroll(progress => { line.style.transform = `scaleX(${progress})`; });
    return () => { stop(); line.style.removeProperty("transform"); };
  }, []));
  return <div className="reading-progress" aria-hidden="true" ref={bar} />;
}
