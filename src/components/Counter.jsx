import { useState } from "react";

function Counter() {

  const [count, setCount] = useState(0);

  // Función básica para obtener Fibonacci
  function fibonacci(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
      let temp = a + b;
      a = b;
      b = temp;
    }
    return b;
  }

  return (
    <div className="counter">
      {/* Mostramos el Fibonacci de la posición "count" */}
      <h2>Fibonacci: {fibonacci(count)}</h2>

      <div className="buttons">
        {/* Botón sumar → pasa al siguiente Fibonacci */}
        <button onClick={() => setCount(count + 1)}>+</button>

        {/* Reset → vuelve al inicio */}
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;
