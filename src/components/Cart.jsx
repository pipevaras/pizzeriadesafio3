import { pizzaCart } from '../otros/pizzas2'
import { useState } from 'react'

const Cart = () => {
    const [cartPizzas, setCartPizzas] = useState(pizzaCart)

    // Aumentar cantidad
    const handleIncrease = (id) => {
        const updatedCart = cartPizzas.map(pizza =>
            pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
        )
        setCartPizzas(updatedCart)
    }


    const handleDecrease = (id) => {
        const updatedCart = cartPizzas
            .map(pizza =>
                pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
            )
            .filter(pizza => pizza.count > 0)
        setCartPizzas(updatedCart)
    }


    const total = cartPizzas.reduce(
        (sum, pizza) => sum + pizza.price * pizza.count,
        0
    )

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem' }}>
            <h2>Detalles del pedido:</h2>

            {cartPizzas.length === 0 ? (
                <p>Tu carrito está vacío 🛒</p>
            ) : (
                <>
                    {cartPizzas.map(pizza => (
                        <div
                            key={pizza.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                marginBottom: '1rem',
                                borderBottom: '1px solid #ddd',
                                paddingBottom: '1rem',
                            }}
                        >
                            <img
                                src={pizza.img}
                                alt={pizza.name}
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    objectFit: 'cover',
                                    marginRight: '1rem',
                                    borderRadius: '8px'
                                }}
                            />
                            <div style={{ flex: 1 }}>
                                <p style={{ margin: 0, fontWeight: 'bold', textTransform: 'capitalize' }}>
                                    {pizza.name}
                                </p>
                                <p style={{ margin: 0 }}>
                                    ${pizza.price.toLocaleString('es-CL')}
                                </p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <button
                                    onClick={() => handleDecrease(pizza.id)}
                                    style={{
                                        backgroundColor: 'red',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        width: '30px',
                                        height: '30px',
                                        cursor: 'pointer',
                                        fontWeight: 'bold',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: 0
                                    }}
                                >
                                    -
                                </button>

                                <p style={{ margin: '0 0.5rem', minWidth: '20px', textAlign: 'center' }}>
                                    {pizza.count}
                                </p>

                                <button
                                    onClick={() => handleIncrease(pizza.id)}
                                    style={{
                                        backgroundColor: 'green',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        width: '30px',
                                        height: '30px',
                                        cursor: 'pointer',
                                        fontWeight: 'bold',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: 0
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}

                    <hr />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                        <p>Total:</p>
                        <p>${total.toLocaleString('es-CL')}</p>
                    </div>

                    <button
                        style={{
                            marginTop: '1rem',
                            width: '100%',
                            padding: '0.75rem',
                            backgroundColor: 'black',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '1rem'
                        }}

                    >
                        Pagar
                    </button>
                </>
            )}
        </div>
    )
}

export default Cart