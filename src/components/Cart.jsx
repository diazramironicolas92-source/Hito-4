import { useState } from "react";
import { pizzaCart } from "../pizzas";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const aumentarCantidad = (pizzaId) => {
    const nuevoCart = cart.map((pizza) =>
      pizza.id === pizzaId
        ? { ...pizza, count: pizza.count + 1 }
        : pizza
    );

    setCart(nuevoCart);
  };

  const disminuirCantidad = (pizzaId) => {
    const nuevoCart = cart
      .map((pizza) =>
        pizza.id === pizzaId
          ? { ...pizza, count: pizza.count - 1 }
          : pizza
      )
      .filter((pizza) => pizza.count > 0);

    setCart(nuevoCart);
  };

  const total = cart.reduce(
    (acumulador, pizza) => acumulador + pizza.price * pizza.count,
    0
  );

  return (
    <main className="container my-4">
      <h2 className="text-center mb-4">Carrito de compras</h2>

      {cart.length === 0 ? (
        <p className="text-center">El carrito está vacío.</p>
      ) : (
        <>
          <div className="list-group">
            {cart.map((pizza) => (
              <div
                className="list-group-item"
                key={pizza.id}
              >
                <div className="row align-items-center">
                  <div className="col-12 col-md-2 text-center">
                    <img
                      src={pizza.img}
                      alt={`Pizza ${pizza.name}`}
                      className="img-fluid rounded"
                    />
                  </div>

                  <div className="col-12 col-md-3 text-center">
                    <h3 className="h5">Pizza {pizza.name}</h3>
                  </div>

                  <div className="col-12 col-md-2 text-center">
                    <p className="mb-0">
                      ${pizza.price.toLocaleString("es-AR")}
                    </p>
                  </div>

                  <div className="col-12 col-md-3 d-flex justify-content-center align-items-center gap-3">
                    <button
                      className="btn btn-danger btn-sm"
                      type="button"
                      onClick={() => disminuirCantidad(pizza.id)}
                    >
                      -
                    </button>

                    <span>{pizza.count}</span>

                    <button
                      className="btn btn-primary btn-sm"
                      type="button"
                      onClick={() => aumentarCantidad(pizza.id)}
                    >
                      +
                    </button>
                  </div>

                  <div className="col-12 col-md-2 text-center">
                    <p className="mb-0">
                      ${(pizza.price * pizza.count).toLocaleString("es-AR")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-end mt-4">
            <h3>Total: ${total.toLocaleString("es-AR")}</h3>
            <button className="btn btn-success mt-2" type="button">
              Pagar
            </button>
          </div>
        </>
      )}
    </main>
  );
};

export default Cart;