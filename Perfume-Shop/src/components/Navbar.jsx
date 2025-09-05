import { Link } from "react-router";

function Navbar() {
  return (
    <div className="container">
      <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
        <div className="col-md-3 mb-2 mb-md-0">
          <a
            href="/"
            className="d-inline-flex link-body-emphasis text-decoration-none"
          >
            <h3 className="bi">Perfume Shop</h3>
          </a>
        </div>

        <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
          <li>
            <Link to="home" className="nav-link px-2 link-secondary">
              HOME
            </Link>
          </li>
          <li>
            <a href="#" className="nav-link px-2 link-secondary">
              WOMEN'S
            </a>
          </li>
          <li>
            <a href="#" className="nav-link px-2 link-secondary">
              MAN'S
            </a>
          </li>
          <li>
            <a href="#" className="nav-link px-2 link-secondary">
              GALLERY
            </a>
          </li>
          <li>
            <a href="#" className="nav-link px-2 link-secondary">
              ABOUT
            </a>
          </li>
        </ul>

        <div className="col-md-3 text-end">
          <button type="button" className="btn btn-outline-primary me-2">
            Login
          </button>
          <button type="button" className="btn btn-primary">
            Sign-up
          </button>
        </div>
      </header>
    </div>
  );
}

export default Navbar;
