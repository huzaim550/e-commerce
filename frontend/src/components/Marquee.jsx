const announcements = [
  "La Belle Étoffe",
  "Elegance in Every Thread",
  "Discover Timeless Fashion",
  "Crafted for Your Style",
  "La Belle Étoffe",
  "Elegance in Every Thread",
  "Discover Timeless Fashion",
  "Crafted for Your Style",
];



const Marquee = () => {
  return (
    <div className="w-full overflow-hidden bg-neutral-950 py-3 text-white">
      <div className="flex w-max motion-safe:animate-marquee-scroll hover:[animation-play-state:paused]">
        {[0, 1].map((group) => (
          <div
            className="flex w-max shrink-0 items-center"
            key={group}
            aria-hidden={group === 1}
          >
            {announcements.map((item, index) => (
              <span
                className="inline-flex items-center gap-6 whitespace-nowrap pr-6 text-xs font-medium uppercase tracking-[0.12em]"
                key={index}
              >
                {item}
                <span className="text-[15px] text-neutral-400">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marquee