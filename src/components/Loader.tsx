import { useEffect, useState } from 'react';
import './Loader.scss';

// Frame sequence: which bars are visible in each frame
const frames = [
  [4],           // Frame 1: only middle bar
  [3, 4, 5],     // Frame 2: middle 3 bars
  [2, 3, 4, 5, 6],   // Frame 3: middle 5 bars
  [1, 2, 3, 4, 5, 6, 7],  // Frame 4: middle 7 bars
  [0, 1, 2, 3, 4, 5, 6, 7, 8],  // Frame 5: all 9 bars
  [1, 2, 3, 4, 5, 6, 7, 8],  // Frame 6: 8 bars (no first)
  [2, 3, 4, 5, 6, 7, 8],   // Frame 7: 7 bars
  [3, 4, 5, 6, 7],   // Frame 8: 5 bars
  [4, 5, 6],     // Frame 9: 3 bars
  [5],           // Frame 10: one bar
];

// Bar heights in pixels (from Figma design)
const barHeights = [15, 49, 89, 33, 49, 85, 81, 29, 15];

export const Loader = () => {
  const [currentFrame, setCurrentFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % frames.length);
    }, 90); // 90ms per frame for smooth animation

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-container">
      <div className="loader">
        {barHeights.map((height, index) => (
          <div
            key={index}
            className="bar"
            style={{
              height: `${height}px`,
              opacity: frames[currentFrame].includes(index) ? 1 : 0,
            }}
          />
        ))}
      </div>
    </div>
  );
};
