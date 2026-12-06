
import { Clapperboard, CircleHelp, Settings } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="brand-icon">
          <Clapperboard size={23} />
        </div>
        <span>MiniPrompt<span className="brand-highlight">2Video</span></span>
      </div>

      <div className="nav-right">
        
        <span className="beta-badge">BETA</span>

        <button className="icon-button" aria-label="Help">
          <CircleHelp size={19} />
        </button>

        <button className="icon-button" aria-label="Settings">
          <Settings size={19} />
        </button>

        <div className="avatar">A</div>
      </div>
    </nav>
  );
}

export default Navbar;
