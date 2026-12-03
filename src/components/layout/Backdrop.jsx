import nightSky from '../../assets/images/christmas-night-bg.webp';

const SNOWFLAKE_COUNT = 26;

/** Deterministic pseudo-random spread so flakes look scattered without re-rolling on every render. */
const SNOWFLAKES = Array.from({ length: SNOWFLAKE_COUNT }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  size: `${2 + (index % 4)}px`,
  duration: `${11 + ((index * 7) % 10)}s`,
  delay: `${-((index * 13) % 20)}s`,
  opacity: 0.35 + ((index * 5) % 6) / 10,
}));

/** Fixed starry-night scene with gentle snowfall, purely decorative. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <img className="backdrop__image" src={nightSky} alt="" decoding="async" />
      <div className="backdrop__shade" />
      <div className="backdrop__snow">
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            className="backdrop__flake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
