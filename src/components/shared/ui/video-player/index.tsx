'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { clsx } from 'clsx';
// import { PlayVideo } from '@/components/icons';

export interface VideoPlayerProps {
  /** Video source URL */
  videoSrc: string;
  /** Thumbnail image source */
  thumbnailSrc: string;
  /** Alt text for the thumbnail image */
  thumbnailAlt: string;
  /** Text to display in the top-left corner */
  overlayText?: string;
  /** Custom className for the container */
  className?: string;
  /** Video title for accessibility */
  title?: string;
  /** Whether the video should be muted by default */
  muted?: boolean;
  /** Custom play button size */
  playButtonSize?: 'sm' | 'md' | 'lg';
  /** Custom overlay text position */
  textPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  /** Callback when video starts playing */
  onPlay?: () => void;
  /** Callback when video is paused */
  onPause?: () => void;
  /** Callback when video ends */
  onEnded?: () => void;
  /** Enable video protection (prevents downloading) */
  enableProtection?: boolean;
  /** Custom error message for protection violations */
  protectionMessage?: string;
}

const playButtonSizes = {
  sm: 'w-12 h-12',
  md: 'w-16 h-16',
  lg: 'w-20 h-20',
};

const textPositions = {
  'top-left': 'top-4 left-4',
  'top-right': 'top-4 right-4',
  'bottom-left': 'bottom-4 left-4',
  'bottom-right': 'bottom-4 right-4',
};

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoSrc,
  thumbnailSrc,
  thumbnailAlt,
  overlayText = 'immobilien',
  className,
  title = 'Video Player',
  muted = true,
  playButtonSize = 'lg',
  textPosition = 'top-left',
  onPlay,
  onPause,
  onEnded,
  enableProtection = true,
  protectionMessage = 'Video content is protected',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [videoBlobUrl, setVideoBlobUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Video protection: Load video as blob to prevent direct URL access
  useEffect(() => {
    if (enableProtection && videoSrc) {
      const loadVideoAsBlob = async () => {
        try {
          const response = await fetch(videoSrc, {
            method: 'GET',
            headers: {
              'Range': 'bytes=0-',
            },
          });
          
          if (response.ok) {
            const blob = await response.blob();
            const blobUrl = URL.createObjectURL(blob);
            setVideoBlobUrl(blobUrl);
          }
        } catch (error) {
          console.error('Failed to load video as blob:', error);
        }
      };

      loadVideoAsBlob();
    }

    // Cleanup blob URL on unmount
    return () => {
      if (videoBlobUrl) {
        URL.revokeObjectURL(videoBlobUrl);
      }
    };
  }, [videoSrc, enableProtection, videoBlobUrl]);

  // Protection: Disable right-click and context menu
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      if (enableProtection) {
        e.preventDefault();
        alert(protectionMessage);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (enableProtection) {
        // Disable common download shortcuts
        if (
          (e.ctrlKey || e.metaKey) && 
          (e.key === 's' || e.key === 'S') // Ctrl+S / Cmd+S
        ) {
          e.preventDefault();
          alert(protectionMessage);
        }
        
        // Disable F12, Ctrl+Shift+I, Ctrl+U
        if (
          e.key === 'F12' ||
          ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') ||
          ((e.ctrlKey || e.metaKey) && e.key === 'u')
        ) {
          e.preventDefault();
          alert(protectionMessage);
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('contextmenu', handleContextMenu);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      if (container) {
        container.removeEventListener('contextmenu', handleContextMenu);
        document.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [enableProtection, protectionMessage]);

  const handlePlay = async () => {
    if (!videoRef.current) return;

    try {
      setIsLoading(true);
      await videoRef.current.play();
      setIsPlaying(true);
      onPlay?.();
    } catch (error) {
      console.error('Error playing video:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePause = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    setIsPlaying(false);
    onPause?.();
  };

  const handleEnded = () => {
    setIsPlaying(false);
    onEnded?.();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (isPlaying) {
        handlePause();
      } else {
        handlePlay();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={clsx(
        'relative w-full aspect-video rounded-2xl overflow-hiddencursor-pointer group',
        'focus:outline-none',
        'select-none', // Prevent text selection
        className
      )}
      onClick={isPlaying ? handlePause : handlePlay}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={isPlaying ? 'Pause video' : 'Play video'}
      title={title}
      onDragStart={(e) => enableProtection && e.preventDefault()}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className={clsx(
          'w-full h-full object-cover transition-opacity duration-300',
          {
            'opacity-100': isPlaying,
            'opacity-0': !isPlaying,
          }
        )}
        muted={muted}
        playsInline
        onEnded={handleEnded}
        preload="metadata"
        controls={false}
        controlsList="nodownload nofullscreen noremoteplayback"
        disablePictureInPicture
        onContextMenu={(e) => enableProtection && e.preventDefault()}
        onDragStart={(e) => enableProtection && e.preventDefault()}
        style={{
          pointerEvents: enableProtection ? 'none' : 'auto',
        }}
      >
        <source 
          src={enableProtection && videoBlobUrl ? videoBlobUrl : videoSrc} 
          type="video/mp4" 
        />
        Your browser does not support the video tag.
      </video>

      {/* Thumbnail Image */}
      <div
        className={clsx(
          'absolute inset-0 w-full h-full transition-opacity duration-300',
          {
            'opacity-100': !isPlaying,
            'opacity-0 select-none': isPlaying,
          }
        )}
      >
        <Image
          src={thumbnailSrc}
          alt={thumbnailAlt}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Overlay Text */}
      {overlayText && (
        <div
          className={clsx(
            'absolute z-10 text-white font-medium text-lg',
            'transition-opacity duration-300 group-hover:opacity-80',
            textPositions[textPosition],
            {
              'opacity-100': !isPlaying,
              'opacity-0': isPlaying,
            }
          )}
        >
          {overlayText}
        </div>
      )}

      {/* Play/Pause Button */}
      <div
        className={clsx(
          'absolute inset-0 flex items-center justify-center z-20',
          'transition-all duration-300 group-hover:scale-110',
          {
            'opacity-100': !isPlaying,
            'opacity-0': isPlaying,
          }
        )}
      >
        <div
          className={clsx(
            'bg-primary backdrop-blur-sm rounded-full flex items-center justify-center',
            'shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:scale-110 cursor-pointer',
            playButtonSizes[playButtonSize]
          )}
        >
          {/* {isLoading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-t-transparent" />
          ) : (
            <PlayVideo />
          )} */}
        </div>
      </div>

      {/* Pause Button (when playing) */}
      {isPlaying && (
        <div
          className="absolute inset-0 flex items-center justify-center z-20 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            handlePause();
          }}
        >
          <div
            className={clsx(
              'bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center',
              'shadow-lg transition-all duration-300 hover:bg-white hover:shadow-xl',
              playButtonSizes[playButtonSize]
            )}
          >
            <div className="flex space-x-1">
              <div className="w-1 bg-primary h-6" />
              <div className="w-1 bg-primary h-6" />
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-30">
          <div className="text-white text-sm font-medium">Loading...</div>
        </div>
      )}

      {/* Protection Overlay - Invisible but prevents interaction with video element */}
      {enableProtection && (
        <div 
          className="absolute inset-0 z-10 cursor-pointer"
          onClick={isPlaying ? handlePause : handlePlay}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="button"
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
      )}
    </div>
  );
};

export default VideoPlayer;
