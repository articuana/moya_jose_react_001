import { useState } from "react";

function Counter() {
    // a = número anterior, b = número actual
    const [a, setA] = useState(0);
    const [b, setB] = useState(1);

    // Array con la secuencia generada
    const [sequence, setSequence] = useState([0]);

    const nextFibonacci = () => {
        const next = a + b;

        // Actualizar valores a y b
        setA(b);
        setB(next);

        // Agregar el nuevo número a la secuencia
        setSequence(prev => [...prev, next]);
    };

    const resetSequence = () => {
        // Volver al estado inicial
        setA(0);
        setB(1);
        setSequence([0]);
    };

    return (
        <div className='counter'>
            <h2>Fibonacci actual: {a}</h2>

            <div className='buttons'>
                <button onClick={nextFibonacci}>
                    Siguiente Fibonacci
                </button>

                <button onClick={resetSequence} style={{ marginLeft: "10px" }}>
                    Reset
                </button>
            </div>

            <h3>Secuencia generada:</h3>
            <div className="sequence">
                {sequence.map((num, index) => (
                    <span key={index} className="sequence-item">
                        {num}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default Counter;
