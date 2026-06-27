import { useEffect, useState } from "react";
import { PetalType } from "../types";

export default function FallingPetals() {
  const [petals, setPetals] = useState<PetalType[]>([]);

  useEffect(() => {
    // Generate petals with highly random intervals, positions, and shapes
    const count = 35;
    const initialPetals: PetalType[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${10 + Math.random() * 18}s`, // slow romantic speed
      size: `${8 + Math.random() * 14}px`, // organic variation
      rotation: `${Math.random() * 360}deg`,
    }));
    setPetals(initialPetals);
  }, []);

  return (
    <div className="falling-petals-container" id="falling-petals-container">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: petal.size,
            transform: `rotate(${petal.rotation})`,
          }}
        />
      ))}
    </div>
  );
}
