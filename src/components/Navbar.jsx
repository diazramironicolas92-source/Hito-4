const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <div className="container-fluid">
        <span className="navbar-brand">Pizzeria Mamma Mia!</span>

        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-outline-light btn-sm" type="button">
            🏠 Home
          </button>

          {token ? (
            <>
              <button className="btn btn-outline-light btn-sm" type="button">
                🔓 Perfil
              </button>
              <button className="btn btn-outline-light btn-sm" type="button">
                🔒 Cerrar sesion
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-outline-light btn-sm" type="button">
                🔐 Login
              </button>
              <button className="btn btn-outline-light btn-sm" type="button">
                📝 Register
              </button>
            </>
          )}

          <button className="btn btn-info btn-sm" type="button">
            🛒 Total: ${total.toLocaleString("es-AR")}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
