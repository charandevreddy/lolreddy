import { useState } from "react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/pfp.png.asset.json";
import moon from "@/assets/moon.png.asset.json";
import sun from "@/assets/w-sun.png.asset.json";
import resume from "@/assets/charan_dev_resume.pdf.asset.json";

export type Theme = "light" | "dark";

export function Navbar({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const [menuopen, setMenuopen] = useState(false);
  return (
    <div className="navbar">
      <img src={logo.url} alt="Me" className="logo" />
      <button type="button" aria-label="Menu" className="menu" onClick={() => setMenuopen(!menuopen)}>
        <span></span><span></span><span></span><span></span>
      </button>
      <button type="button" aria-label="Toggle theme" className="toggle-button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        <img src={theme === "light" ? moon.url : sun.url} alt="" />
      </button>
      <div>
        <ul className={menuopen ? "open" : ""} onClick={() => setMenuopen(false)}>
          <li><b><Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }}>Home</Link></b></li>
          <li><b><Link to="/aboutme" activeProps={{ className: "active" }}>About Me</Link></b></li>
          <li><b><a target="_blank" rel="noopener noreferrer" href="https://medium.com/@charandevreddy/life-seems-that-it-completed-within-a-snap-but-not-e20c47ef79ed">Blogs</a></b></li>
          <li><b><a href={resume.url} target="_blank" rel="noopener noreferrer">Resume</a></b></li>
        </ul>
      </div>
    </div>
  );
}
