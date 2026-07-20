import { useEffect, useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1600",
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[450px] overflow-hidden">
      <img
        src={images[index]}
        alt=""
        className="w-full h-full object-cover duration-500"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#eaeded]" />
    </div>
  );
};

export default HeroSlider;
