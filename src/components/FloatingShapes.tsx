import { useEffect, useState } from "react";

const shapes = [
  { size: 280, x: 10, y: 20, duration: 18, delay: 0, color: "hsl(var(--primary) / 0.06)" },
  { size: 200, x: 75, y: 60, duration: 22, delay: 2, color: "hsl(var(--primary) / 0.04)" },
  { size: 160, x: 50, y: 80, duration: 20, delay: 4, color: "hsl(var(--primary) / 0.05)" },
  { size: 120, x: 85, y: 15, duration: 16, delay: 1, color: "hsl(var(--primary) / 0.07)" },
];

const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {shapes.map((shape, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-float"
          style={{
            width: shape.size,
            height: shape.size,
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            background: shape.color,
            filter: "blur(60px)",
            animationDuration: `${shape.duration}s`,
            animationDelay: `${shape.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingShapes;
