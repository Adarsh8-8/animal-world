import desktopLightWallpaper from '../assets/light-mode-desktop-wallpaper.png'
import mobileLightWallpaper from '../assets/light-mode-mobile-wallpaper.png'
import desktopDarkWallpaper from '../assets/dark-mode-desktop-underwater-wallpaper.png'
import mobileDarkWallpaper from '../assets/dark-mode-mobile-underwater-wallpaper.png'

export function HomeEnvironment() {
  return <div className="home-environment" aria-hidden="true">
    <div className="home-environment__desktop-wallpaper" style={{ backgroundImage: `url(${desktopLightWallpaper})` }} />
    <div className="home-environment__mobile-wallpaper" style={{ backgroundImage: `url(${mobileLightWallpaper})` }} />
    <div className="home-environment__desktop-dark-wallpaper" style={{ backgroundImage: `url(${desktopDarkWallpaper})` }} />
    <div className="home-environment__mobile-dark-wallpaper" style={{ backgroundImage: `url(${mobileDarkWallpaper})` }} />
    <div className="home-environment__reef" />
    <div className="home-environment__shallows" />
    <div className="home-environment__water-texture" />
    <svg className="home-environment__bird" viewBox="0 0 320 220">
      <defs><linearGradient id="birdWing" x1="0" x2="1"><stop stopColor="#ef4d26" /><stop offset=".45" stopColor="#f4a227" /><stop offset=".7" stopColor="#42b774" /><stop offset="1" stopColor="#1f72c9" /></linearGradient></defs>
      <path d="M164 110C123 59 92 37 31 18c40 33 62 66 75 99-45-22-75-26-103-18 37 17 68 34 105 51 36 16 74 12 112-10Z" fill="url(#birdWing)" />
      <path d="M157 116c31-32 70-52 132-56-39 23-62 47-81 75 43-9 75-4 106 13-42 7-79 18-122 30-39 11-68 2-94-21Z" fill="url(#birdWing)" />
      <path d="M104 128c35-23 80-28 121-9 16 7 25 16 34 27-23-8-42-8-59 0-23 12-44 13-66 4l-45 32 23-46-44-12Z" fill="#e64228" />
      <path d="m90 146-66 49 82-35Z" fill="#2589cf" /><path d="m114 157-33 47 54-35Z" fill="#39b779" />
      <path d="M227 126c14 3 25 12 35 23-17-3-29-2-40 5Z" fill="#f5ce49" /><circle cx="227" cy="121" r="4" fill="#102033" />
    </svg>
  </div>
}
