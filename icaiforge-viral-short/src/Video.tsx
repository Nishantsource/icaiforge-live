import React from 'react';
import {Composition} from 'remotion';
import {Root} from './Root';

export const Video: React.FC = () => {
  return (
    <Composition
      id="ICAIForgeShort"
      component={Root}
      durationInFrames={30 * 26} // 26 seconds at 30fps
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
