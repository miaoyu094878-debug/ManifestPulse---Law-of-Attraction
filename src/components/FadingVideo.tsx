import React, { useEffect, useRef, useState } from "react";

interface FadingVideoProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackBackground: string;
  rootMargin?: string;
}

const FADE_MS = 500;
const FADE_OUT_LEAD = 0.55;

export const FadingVideo: React.FC<FadingVideoProps> = ({
  src,
  className = "",
  style = {},
  fallbackBackground,
  rootMargin = "300px",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasError, setHasError] = useState(false);

  const rafIdRef = useRef<number | null>(null);
  const fadingOutRef = useRef<boolean>(false);

  // 1. IntersectionObserver to delay video load until near viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  // Smooth rAF fade helper with easeOutCubic
  const fadeTo = (targetOpacity: number, durationMs: number = FADE_MS) => {
    const video = videoRef.current;
    if (!video) return;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const startOpacity = parseFloat(video.style.opacity || "0");
    const delta = targetOpacity - startOpacity;
    if (Math.abs(delta) < 0.001) {
      video.style.opacity = String(targetOpacity);
      return;
    }

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // easeOutCubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentOpacity = startOpacity + delta * easeProgress;

      if (video) {
        video.style.opacity = String(currentOpacity);
      }

      if (progress < 1) {
        rafIdRef.current = requestAnimationFrame(step);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = requestAnimationFrame(step);
  };

  // Video listeners and playback management
  useEffect(() => {
    if (!shouldLoad || hasError) return;
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = "0";

    const handleLoadedData = () => {
      video
        .play()
        .then(() => {
          fadeTo(1, FADE_MS);
        })
        .catch(() => {
          // Autoplay policy or error fallback
          video.style.opacity = "1";
        });
    };

    const handleTimeUpdate = () => {
      if (!video.duration || isNaN(video.duration)) return;
      const remaining = video.duration - video.currentTime;

      if (remaining <= FADE_OUT_LEAD && remaining > 0 && !fadingOutRef.current) {
        fadingOutRef.current = true;
        fadeTo(0, FADE_MS);
      }
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      setTimeout(() => {
        if (!video) return;
        video.currentTime = 0;
        fadingOutRef.current = false;
        video
          .play()
          .then(() => {
            fadeTo(1, FADE_MS);
          })
          .catch(() => {});
      }, 100);
    };

    const handleError = () => {
      setHasError(true);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("error", handleError);

    video.load();

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("error", handleError);
    };
  }, [shouldLoad, hasError, src]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden pointer-events-none ${className}`}
      style={{
        background: fallbackBackground,
        ...style,
      }}
    >
      {shouldLoad && !hasError && (
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          autoPlay
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover transition-none pointer-events-none"
          style={{ opacity: 0 }}
        />
      )}
    </div>
  );
};
