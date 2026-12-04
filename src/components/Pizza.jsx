import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const consultarPizza = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/pizzas/p001");
      const data = await response.json();

      setPizza(data);
      setLoading(false);
    } catch (error) {
      console.error("Error al consultar la pizza:", error);
      setError("No se pudo cargar la pizza.");
      setLoading(false);
    }
  };

  useEffect(() => {
    consultarPizza();
  }, []);

  if (loading) {
    return <p className="text-center my-4">Cargando pizza...</p>;
  }

  if (error) {
    return <p className="text-center my-4">{error}</p>;
  }

  if (!pizza) {
    return <p className="text-center my-4">No se encontró la pizza.</p>;
  }

  return (
    <main className="container my-4">
      <div className="card shadow-sm">
        <div className="row g-0">
          <div className="col-12 col-md-6">
            <img
              src={pizza.img}
              className="img-fluid rounded-start h-100"
              alt={`Pizza ${pizza.name}`}
            />
          </div>

          <div className="col-12 col-md-6">
            <div className="card-body">
              <h1 className="card-title">Pizza {pizza.name}</h1>
              <p>{pizza.desc}</p>

              <h2 className="h5">Ingredientes:</h2>
              <ul>
                {pizza.ingredients.map((ingrediente) => (
                  <li key={ingrediente}>{ingrediente}</li>
                ))}
              </ul>

              <h2 className="h5">
                Precio: ${pizza.price.toLocaleString("es-AR")}
              </h2>

              <button className="btn btn-dark" type="button">
                Añadir 🛒
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Pizza;