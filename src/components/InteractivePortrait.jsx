export default function InteractivePortrait({ isDark }) {
  return (
    <div className="hero__stage">
      <figure className="hero__portrait-frame">
        <img
          src={isDark ? '/profile-dark.webp' : '/profile_lightmode.png'}
          alt="Portrait of Rany Boy Templado, Associate Software Engineer"
          width="400"
          height="400"
          fetchpriority="high"
          className="hero__portrait"
          draggable="false"
        />
      </figure>
    </div>
  )
}
