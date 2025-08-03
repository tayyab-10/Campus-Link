import React, { useRef, useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { PlayCircleFilled, PauseCircleFilled } from '@ant-design/icons';

const VoiceMessagePlayer = ({ audioUrl }) => {
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const audioBufferRef = useRef(null);
  const animationRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Format time for display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Draw WhatsApp-style waveform
  const drawWaveform = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !audioBufferRef.current) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const channelData = audioBufferRef.current.getChannelData(0);
    const barWidth = 2; // Thin bars like WhatsApp
    const barGap = 1; // Gap between bars
    const barCount = Math.floor(width / (barWidth + barGap));
    const step = Math.ceil(channelData.length / barCount);

    ctx.clearRect(0, 0, width, height);

    const progressBars = Math.floor((progress / 100) * barCount);

    for (let i = 0; i < barCount; i++) {
      let max = 0;
      const start = i * step;
      const end = Math.min(start + step, channelData.length);

      // Find max amplitude for this bar
      for (let j = start; j < end; j++) {
        const value = Math.abs(channelData[j]);
        if (value > max) max = value;
      }

      // Scale amplitude, no minimum height for silent segments
      const barHeight = max * height * 0.8; // Scale to 80% of canvas height
      const x = i * (barWidth + barGap);
      const y = (height - barHeight) / 2;

      // Color bars based on progress
      ctx.fillStyle = i < progressBars ? '#00a884' : '#d1d5db';
      ctx.fillRect(x, y, barWidth, barHeight || 1); // Minimum 1px for visibility
    }
  }, [progress]);

  // Initialize audio context and cache buffer
  useEffect(() => {
    let audioContext;
    let source;

    const initAudioContext = async () => {
      try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const response = await fetch(audioUrl);
        if (!response.ok) throw new Error('Failed to fetch audio');
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        audioBufferRef.current = audioBuffer;

        source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);

        drawWaveform();
      } catch (error) {
        console.error('Audio context error:', error);
        message.error('Failed to load audio waveform');
      }
    };

    initAudioContext();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (source) {
        source.disconnect();
      }
      if (audioContext) {
        audioContext.close();
      }
    };
  }, [audioUrl, drawWaveform]);

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      if (audio.duration) {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoaded = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      setProgress(0);
      cancelAnimationFrame(animationRef.current);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Animate waveform
  const animateWaveform = () => {
    drawWaveform();
    animationRef.current = requestAnimationFrame(animateWaveform);
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
      cancelAnimationFrame(animationRef.current);
    } else {
      audioRef.current.play()
        .then(() => {
          animateWaveform();
        })
        .catch((error) => {
          console.error('Playback failed:', error);
          message.error('Failed to play audio');
        });
    }
    setIsPlaying(!isPlaying);
  };
  const handleSeek = (e) => {
    const value = Number(e.target.value);
    if (audioRef.current) {
      const seekTime = (value / 100) * duration;
      audioRef.current.currentTime = seekTime;
      setProgress(value);
      setCurrentTime(seekTime);
    }
  };

  return (
    <div className="flex items-center w-full max-w-md bg-[#f0f2f5] rounded-full px-3 py-2 shadow-sm">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      <button
        onClick={togglePlay}
        className="flex-shrink-0 text-[#00a884] hover:text-[#008069] focus:outline-none transition-transform duration-200 hover:scale-110"
      >
        {isPlaying ? (
          <PauseCircleFilled className="text-2xl" />
        ) : (
          <PlayCircleFilled className="text-2xl" />
        )}
      </button>

      <div className="flex-1 mx-2 relative">
        <canvas
          ref={canvasRef}
          width={200}
          height={32}
          className="w-full h-8 cursor-pointer"
        />
        <input
          type="range"
          value={progress}
          onChange={handleSeek}
          min={0}
          max={100}
          step={0.1}
          className="absolute top-0 left-0 w-full h-8 bg-transparent cursor-pointer appearance-none"
          style={{ zIndex: 10 }}
        />
      </div>

      <span className="text-xs text-[#667781] font-medium">
        {formatTime(isPlaying ? currentTime : duration)}
      </span>

      <style jsx>{`
        input[type='range'] {
          -webkit-appearance: none;
          width: 100%;
          height: 32px;
          background: transparent;
          cursor: pointer;
        }
        input[type='range']::-webkit-slider-runnable-track {
          height: 32px;
          background: transparent;
        }
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          background: #00a884;
          border-radius: 50%;
          margin-top: 10px; /* Align thumb above waveform */
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          transition: transform 0.2s ease;
        }
        input[type='range']:hover::-webkit-slider-thumb {
          transform: scale(1.3);
        }
        input[type='range']::-moz-range-track {
          height: 32px;
          background: transparent;
        }
        input[type='range']::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: #00a884;
          border: none;
          border-radius: 50%;
          margin-top: 10px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          transition: transform 0.2s ease;
        }
        input[type='range']:hover::-moz-range-thumb {
          transform: scale(1.3);
        }
      `}</style>
    </div>
  );
};

export default VoiceMessagePlayer;
