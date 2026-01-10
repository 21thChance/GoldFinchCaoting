import { useEffect, useState } from "react";

export function ImageCarousel ({images,interval = 3000}){
    const[current,setCurrent] = useState(0)

    useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);


    return(
        <div className="w-full h-100 overflow-hidden rounded-lg">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="Application"
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-700 hover:scale-105
            ${index === current ? "opacity-100" : "opacity-0"}
          `}
        />
      ))}

       {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-slate-400 rounded-2xl">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`
                h-2.5 w-2.5 rounded-full transition-all duration-300
                ${
                  index === current
                    ? "bg-brandGold scale-110"
                    : "bg-white/70 hover:bg-brandGold/70"
                }
              `}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};