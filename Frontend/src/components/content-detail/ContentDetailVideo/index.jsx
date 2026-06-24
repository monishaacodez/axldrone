"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import ContentDetailSectionHeader from "../ContentDetailSectionHeader";
import { getYouTubeEmbedUrl, isYouTubePlayer, normalizeVideoData } from "./videoUtils";
import "./_content-detail-video.scss";

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" height="108" viewBox="0 0 164 108" width="164"><path d="m0 0h164v108h-164z" fill="#f75506"/><path d="m71 75v-42l36 21z" fill="#fff"/></svg>
  );
}

function PauseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" height="108" viewBox="0 0 164 108" width="164"><path d="m0 0h164v108h-164z" fill="#f75506"/><g fill="#fff"><path d="m69 33h11v42h-11z"/><path d="m87 33h11v42h-11z"/></g></svg>
  );
}

function EnableSoundIcon() {
  return (
    <svg
      className="content-detail-video__sound-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M3 9v6h4l5 5V4L7 9H3z" fill="currentColor" />
      <path
        d="M15.5 8.5a4.5 4.5 0 010 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M18 6a7.5 7.5 0 010 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14 9l5 5M19 9l-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg
      className="content-detail-video__sound-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M3 9v6h4l5 5V4L7 9H3z" fill="currentColor" />
      <path
        d="M15.5 8.5a4.5 4.5 0 010 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M18 6a7.5 7.5 0 010 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SoundControlButton({ variant, onClick }) {
  const isMute = variant === "mute";
  const label = isMute ? "Mute sound" : "Enable sound";

  return (
    <button
      type="button"
      className="content-detail-video__sound-btn"
      onClick={onClick}
      aria-label={label}
      aria-pressed={isMute}
    >
      {isMute ? <MuteIcon /> : <EnableSoundIcon />}
    </button>
  );
}

function MediaControlButton({ variant, label, onClick }) {
  return (
    <button
      type="button"
      className="content-detail-video__control-btn"
      onClick={onClick}
      aria-label={label}
    >
      {variant === "pause" ? <PauseIcon /> : <PlayIcon />}
    </button>
  );
}

function postYouTubeCommand(iframe, command, args = "") {
  if (!iframe?.contentWindow) return;
  iframe.contentWindow.postMessage(
    JSON.stringify({ event: "command", func: command, args }),
    "*"
  );
}

const YOUTUBE_PLAYER_STATE = {
  ended: 0,
  playing: 1,
  paused: 2,
};

function parseYouTubeMessageData(data) {
  if (typeof data !== "string") return data;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

function getYouTubePlayerState(message) {
  const data = parseYouTubeMessageData(message?.data);
  if (!data) return null;

  if (data.event === "onStateChange") {
    return typeof data.info === "number" ? data.info : null;
  }

  if (data.event === "infoDelivery" && typeof data.info?.playerState === "number") {
    return data.info.playerState;
  }

  return null;
}

function getPlayerModifier(player) {
  if (!player) return "native";
  if (player.kind === "youtube") return "youtube";
  if (player.kind === "embed") {
    return isYouTubePlayer(player) ? "youtube" : "embed";
  }
  return "native";
}

function VideoPlayer({
  player,
  embedUrl,
  videoRef,
  iframeRef,
  isMuted,
  onNativeEnded,
  onNativePause,
  onNativePlay,
}) {
  if (!player) return null;

  if (player.kind === "youtube" || player.kind === "embed") {
    return (
      <iframe
        ref={iframeRef}
        className="content-detail-video__iframe"
        src={embedUrl}
        title="Video player"
        width="1920"
        height="800"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className="content-detail-video__native"
      src={player.src}
      playsInline
      muted={isMuted}
      preload="metadata"
      onEnded={onNativeEnded}
      onPause={onNativePause}
      onPlay={onNativePlay}
    />
  );
}

export default function ContentDetailVideo({ post, sectionHeadings = {} }) {
  const video = normalizeVideoData(post);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = useRef(null);
  const iframeRef = useRef(null);
  const hasEndedRef = useRef(false);
  const isMutedRef = useRef(true);

  useEffect(() => {
    const startMuted = video?.startMuted !== false;
    isMutedRef.current = startMuted;
    setIsMuted(startMuted);
  }, [video?.startMuted, post]);

  const markEnded = useCallback(() => {
    hasEndedRef.current = true;
    setIsPaused(true);
  }, []);

  const markPlaying = useCallback(() => {
    hasEndedRef.current = false;
    setIsPaused(false);
  }, []);

  const applyMutedState = useCallback(
    (muted) => {
      if (!video) return;

      const { player } = video;

      if (player.kind === "video" && videoRef.current) {
        videoRef.current.muted = muted;
      }

      if (isYouTubePlayer(player)) {
        postYouTubeCommand(iframeRef.current, muted ? "mute" : "unMute");
      }
    },
    [video]
  );

  const toggleSound = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      applyMutedState(next);
      return next;
    });
  }, [applyMutedState]);

  const handleStart = useCallback(() => {
    hasEndedRef.current = false;
    const startMuted = video?.startMuted !== false;
    isMutedRef.current = startMuted;
    setIsMuted(startMuted);
    setHasStarted(true);
    setIsPaused(false);
  }, [video?.startMuted]);

  const playMedia = useCallback(() => {
    if (!video) return;

    const { player } = video;
    const shouldMute = isMutedRef.current;

    if (player.kind === "video" && videoRef.current) {
      const el = videoRef.current;
      if (hasEndedRef.current || el.ended) {
        el.currentTime = 0;
        hasEndedRef.current = false;
      }
      el.muted = shouldMute;
      el.play().catch(() => {});
      return;
    }

    if (isYouTubePlayer(player)) {
      if (hasEndedRef.current) {
        postYouTubeCommand(iframeRef.current, "seekTo", [0, true]);
        hasEndedRef.current = false;
      }
      postYouTubeCommand(iframeRef.current, "playVideo");
      postYouTubeCommand(
        iframeRef.current,
        shouldMute ? "mute" : "unMute"
      );
    }
  }, [video]);

  const pauseMedia = useCallback(() => {
    if (!video) return;

    const { player } = video;

    if (player.kind === "video" && videoRef.current) {
      videoRef.current.pause();
      return;
    }

    if (isYouTubePlayer(player)) {
      postYouTubeCommand(iframeRef.current, "pauseVideo");
    }
  }, [video]);

  const togglePlayback = useCallback(() => {
    if (isPaused) {
      playMedia();
      setIsPaused(false);
    } else {
      pauseMedia();
      setIsPaused(true);
    }
  }, [isPaused, pauseMedia, playMedia]);

  const handleNativeEnded = useCallback(() => {
    markEnded();
  }, [markEnded]);

  const handleNativePause = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleNativePlay = useCallback(() => {
    markPlaying();
  }, [markPlaying]);

  useEffect(() => {
    if (!hasStarted || isPaused || !video) return undefined;

    if (video.player.kind === "video" && videoRef.current) {
      const el = videoRef.current;
      el.muted = isMutedRef.current;
      el.play().catch(() => {});
    }

    if (isYouTubePlayer(video.player)) {
      playMedia();
    }

    return undefined;
  }, [hasStarted, isPaused, video, playMedia]);

  useEffect(() => {
    if (!hasStarted || !video) return undefined;

    applyMutedState(isMuted);
    return undefined;
  }, [hasStarted, isMuted, video, applyMutedState]);

  useEffect(() => {
    if (!hasStarted || !video || !isYouTubePlayer(video.player)) {
      return undefined;
    }

    const onMessage = (event) => {
      if (event.origin !== "https://www.youtube.com") return;

      const state = getYouTubePlayerState(event);
      if (state === YOUTUBE_PLAYER_STATE.ended) {
        markEnded();
      } else if (state === YOUTUBE_PLAYER_STATE.paused) {
        setIsPaused(true);
      } else if (state === YOUTUBE_PLAYER_STATE.playing) {
        markPlaying();
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [hasStarted, video, markEnded, markPlaying]);

  if (!video) return null;

  const {
    sectionTitle,
    sectionDesc,
    headingTag,
    actions,
    thumbnail,
    height,
    soundControls,
    youtubeId,
    player,
  } = video;

  const playerModifier = getPlayerModifier(player);
  const isYouTube = isYouTubePlayer(player);
  const activeEmbedUrl = isYouTube
    ? getYouTubeEmbedUrl(youtubeId, {
        autoplay: hasStarted,
        muted: isMuted,
      })
    : player.embedUrl;
  const mediaStyle =
    height && height !== 800
      ? { "--content-detail-video-height": `${height / 10}rem` }
      : undefined;

  const resolvedHeadingTag = headingTag ?? sectionHeadings.video ?? "h2";
  const hasHeader = sectionTitle || sectionDesc || actions.length > 0;
  const playAriaLabel = sectionTitle || "Play video";
  const showPlaybackControls = hasStarted && (isHovered || isPaused);
  const showEnableSoundControl =
    hasStarted && !isYouTube && isMuted && soundControls;
  const showMuteControl = hasStarted && !isYouTube && !isMuted;
  const controlVariant = isPaused ? "play" : "pause";
  const controlLabel = isPaused ? playAriaLabel : "Pause video";

  return (
    <section
      className="content-detail-video"
      aria-label={sectionTitle || "Video"}
    >
      {hasHeader ? (
        <ContentDetailSectionHeader
          title={sectionTitle}
          desc={sectionDesc}
          headingTag={resolvedHeadingTag}
          actions={actions}
        />
      ) : null}

      <div className="content-detail-video__bleed">
        <div
          className="content-detail-video__media"
          style={mediaStyle}
          data-started={hasStarted ? "true" : "false"}
          data-paused={isPaused ? "true" : "false"}
          data-muted={isMuted ? "true" : "false"}
          data-player={playerModifier}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {hasStarted ? (
            <>
              <div
                className={`content-detail-video__player content-detail-video__player--${playerModifier}`}
              >
                <VideoPlayer
                  player={player}
                  embedUrl={activeEmbedUrl}
                  videoRef={videoRef}
                  iframeRef={iframeRef}
                  isMuted={isMuted}
                  onNativeEnded={handleNativeEnded}
                  onNativePause={handleNativePause}
                  onNativePlay={handleNativePlay}
                />
              </div>

              {showPlaybackControls ? (
                <div className="content-detail-video__controls">
                  <MediaControlButton
                    variant={controlVariant}
                    label={controlLabel}
                    onClick={togglePlayback}
                  />
                </div>
              ) : null}

              {showEnableSoundControl || showMuteControl ? (
                <div className="content-detail-video__toolbar">
                  {showEnableSoundControl ? (
                    <SoundControlButton variant="enable" onClick={toggleSound} />
                  ) : (
                    <SoundControlButton variant="mute" onClick={toggleSound} />
                  )}
                </div>
              ) : null}
            </>
          ) : (
            <button
              type="button"
              className="content-detail-video__trigger"
              onClick={handleStart}
              aria-label={playAriaLabel}
            >
              {thumbnail ? (
                <Image
                  src={thumbnail}
                  alt=""
                  fill
                  className="content-detail-video__thumb"
                  sizes="100vw"
                  priority={false}
                />
              ) : (
                <span
                  className="content-detail-video__thumb-placeholder"
                  aria-hidden="true"
                />
              )}

              <span className="content-detail-video__overlay" aria-hidden="true">
                <span className="content-detail-video__control-btn content-detail-video__control-btn--preview">
                  <PlayIcon />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
