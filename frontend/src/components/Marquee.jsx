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
    <>
    <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              className="marquee-group"
              key={group}
              aria-hidden={group === 1}
            >
              {announcements.map((item, index) => (
                <span className="marquee-item" key={index}>
                  {item}
                  <span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

    </>
  )
}

export default Marquee