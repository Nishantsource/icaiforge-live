import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  Audio,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from 'remotion';
import captions from '../assets/captions.json';

// Helper to get current caption based on timestamps (ms)
const useCurrentCaption = () => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const timeMs = (frame / fps) * 1000;
  const [current, setCurrent] = useState('');
  useEffect(() => {
    // Find the last caption whose start <= timeMs
    const cap = captions.find((c: any) => c.start <= timeMs && (!c.end || c.end > timeMs));
    setCurrent(cap ? cap.text : '');
  }, [timeMs]);
  return current;
};

export const Root: React.FC = () => {
  const {fps, width, height} = useVideoConfig();
  const frame = useCurrentFrame();
  const currentCaption = useCurrentCaption();

  // Scene start frames (30fps)
  const scene1Start = 0;
  const scene2Start = Math.round(3.5 * fps);
  const scene3Start = Math.round(9.5 * fps);
  const scene4Start = Math.round(16.5 * fps);
  const scene5Start = Math.round(21.5 * fps);

  // Simple spring for entrance animations
  const springAnim = spring({frame: frame - scene1Start, fps, config: {damping: 200, stiffness: 100}});

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Background grid / orbs could be added here */}

      {/* Scene 1: Hook */}
      <Sequence from={scene1Start} durationInFrames={Math.round(3.5 * fps)}>
        {/* Placeholder for books stack image */}
        <Img
          src={staticFile('assets/books_stack.png')}
          style={{
            position: 'absolute',
            width: width * 0.8,
            left: width * 0.1,
            top: height * 0.2,
            transform: `scale(${springAnim}) rotate(${interpolate(springAnim, [0, 1], [-30, 0])}deg)`,
          }}
        />
        {/* Time wasted stamp */}
        <Img
          src={staticFile('assets/time_wasted_stamp.png')}
          style={{
            position: 'absolute',
            width: width * 0.4,
            left: width * 0.3,
            top: height * 0.5,
            opacity: springAnim,
          }}
        />
        {/* ICAIForge AI card */}
        <Img
          src={staticFile('assets/icaiforge_card.png')}
          style={{
            position: 'absolute',
            width: width * 0.9,
            left: width * 0.05,
            top: height * 0.6,
            opacity: springAnim,
          }}
        />
      </Sequence>

      {/* Scene 2: Interactive Demo */}
      <Sequence from={scene2Start} durationInFrames={Math.round(6 * fps)}>
        {/* Phone mockup */}
        <Img
          src={staticFile('assets/phone_mockup.png')}
          style={{
            position: 'absolute',
            width: width * 0.8,
            left: width * 0.1,
            top: height * 0.1,
            transform: `rotateY(${interpolate((frame - scene2Start) / fps, [0, 2], [30, 0])}deg)`,
          }}
        />
        {/* Screenshots from Playwright */}
        <Img
          src={staticFile('assets/step1.png')}
          style={{
            position: 'absolute',
            width: width * 0.7,
            left: width * 0.15,
            top: height * 0.15,
            opacity: spring({frame: frame - scene2Start, fps, config: {damping: 200}}),
          }}
        />
        {/* Additional steps could be added similarly */}
      </Sequence>

      {/* Scene 3: PDF Showcase */}
      <Sequence from={scene3Start} durationInFrames={Math.round(7 * fps)}>
        <Img
          src={staticFile('assets/pdf1.png')}
          style={{
            position: 'absolute',
            width: width * 0.45,
            left: width * 0.05,
            top: height * 0.2,
            transform: `scale(${spring({frame: frame - scene3Start, fps})})`,
          }}
        />
        <Img
          src={staticFile('assets/pdf2.png')}
          style={{
            position: 'absolute',
            width: width * 0.45,
            left: width * 0.5,
            top: height * 0.2,
            transform: `scale(${spring({frame: frame - scene3Start - fps, fps})})`,
          }}
        />
      </Sequence>

      {/* Scene 4: Offer */}
      <Sequence from={scene4Start} durationInFrames={Math.round(5 * fps)}>
        {/* Free chapters card */}
        <Img
          src={staticFile('assets/free_chapters.png')}
          style={{
            position: 'absolute',
            width: width * 0.45,
            left: width * 0.05,
            top: height * 0.4,
            opacity: spring({frame: frame - scene4Start, fps}),
          }}
        />
        {/* Lifetime price card */}
        <Img
          src={staticFile('assets/lifetime_price.png')}
          style={{
            position: 'absolute',
            width: width * 0.45,
            left: width * 0.5,
            top: height * 0.4,
            opacity: spring({frame: frame - scene4Start - fps, fps}),
          }}
        />
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence from={scene5Start} durationInFrames={Math.round(4.5 * fps)}>
        <Img
          src={staticFile('assets/browser_bar.png')}
          style={{
            position: 'absolute',
            width: width * 0.9,
            left: width * 0.05,
            top: height * 0.1,
          }}
        />
        {/* Typing effect could be added with animated text */}
        <div
          style={{
            position: 'absolute',
            top: height * 0.3,
            left: width * 0.1,
            fontSize: 48,
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
          }}
        >
          icaiforge-live.vercel.app
        </div>
        <div
          style={{
            position: 'absolute',
            top: height * 0.5,
            left: width * 0.2,
            fontSize: 60,
            color: '#34D399',
            fontWeight: 'bold',
            fontFamily: 'Montserrat, sans-serif',
          }}
        >
          TRY FREE NOW
        </div>
      </Sequence>

      {/* Global voiceover audio */}
      <Audio src={staticFile('assets/voiceover.mp3')} />
      {/* Background beat */}
      <Audio src={staticFile('assets/bg_beat.wav')} volume={0.2} />
      {/* SFX placements */}
      <Audio src={staticFile('assets/whoosh.wav')} startAt={0} />
      <Audio src={staticFile('assets/pop.wav')} startAt={scene2Start / fps} />
      <Audio src={staticFile('assets/click.wav')} startAt={(scene2Start + Math.round(2 * fps)) / fps} />
      <Audio src={staticFile('assets/ding.wav')} startAt={(scene3Start + Math.round(3 * fps)) / fps} />

      {/* Captions overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          width: '100%',
          textAlign: 'center',
          fontSize: 48,
          color: '#fff',
          fontFamily: 'Montserrat, sans-serif',
          textShadow: '2px 2px 4px #000',
        }}
      >
        {currentCaption}
      </div>
    </AbsoluteFill>
  );
};
