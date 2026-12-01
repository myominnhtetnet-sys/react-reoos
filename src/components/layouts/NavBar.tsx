import { Link } from "react-router-dom";
interface NavBarProps{
   userName : string;
   onLogout : () => void;
}
export function Navbar ({ userName, onLogout} : NavBarProps) {
    return (<>
     <header className="navbar bg-white border-bottom px-4" style={{ height: "64px" }}>
  <Link to="/courses" className="navbar-brand fw-bold text-primary">
    Classroom LMS
  </Link>
  <div className="d-flex align-items-center gap-3">
    <span className="small text-secondary">Hello {userName} !!</span>
    <button className="btn btn-light btn-sm" onClick={onLogout}>
      Logout
    </button>
  </div>
</header>

    </>)
}