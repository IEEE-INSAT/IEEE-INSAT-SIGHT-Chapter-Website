'use client';
import { useEffect, useState } from 'react';

export const ShootingStars = ({
  minSpeed = 10,
  maxSpeed = 30,
  minDelay = 1200,
  maxDelay = 4200,
  starColor = '#9E00FF',
  trailColor = '#2EB9DF',
  starWidth = 10,
  starHeight = 1,
  className,
}: {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  className?: string;
}) => {
  const [stars, setStars] = useState<
    {
      id: number;
      x: number;
      y: number;
      angle: number;
      scale: number;
      speed: number;
      distance: number;
    }[]
  >([]);

  useEffect(() => {
    const createStar = () => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight * 0.5;
      const angle = Math.random() * 60 - 30;
      const scale = Math.random() * 1 + 0.5;
      const speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
      const distance = Math.random() * 200 + 100;

      return { id: Date.now(), x, y, angle, scale, speed, distance };
    };

    const addStar = () => {
      setStars(prevStars => [...prevStars.slice(-20), createStar()]);
    };

    const interval = setInterval(
      () => {
        addStar();
      },
      Math.random() * (maxDelay - minDelay) + minDelay,
    );

    return () => clearInterval(interval);
  }, [minSpeed, maxSpeed, minDelay, maxDelay]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStars(prevStars => prevStars.filter(star => Date.now() - star.id < 3000));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className || ''}`}>
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute animate-shooting-star"
          style={
            {
              left: `${star.x}px`,
              top: `${star.y}px`,
              transform: `rotate(${star.angle}deg) scale(${star.scale})`,
              width: `${starWidth}px`,
              height: `${starHeight}px`,
              animationDuration: `${star.speed}s`,
            } as React.CSSProperties
          }
        >
          <svg
            width={starWidth * 100}
            height={starHeight}
            viewBox={`0 0 ${starWidth * 100} ${starHeight}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="0" y="0" width={starWidth} height={starHeight} fill={starColor} />
            <rect
              x={starWidth}
              y="0"
              width={starWidth * 99}
              height={starHeight}
              fill={`url(#gradient-${star.id})`}
            />
            <defs>
              <linearGradient id={`gradient-${star.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={trailColor} stopOpacity="1" />
                <stop offset="100%" stopColor={trailColor} stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}
    </div>
  );
};
