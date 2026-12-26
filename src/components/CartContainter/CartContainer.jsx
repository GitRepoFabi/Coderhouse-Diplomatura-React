import { useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import CartItems from '../CartItems/CartItems'

function CartContainer() {
    const navigate = useNavigate()
    const { cart, increaseItem, decreaseItem, removeItem, clearCart } = useCart()

    if (cart.length === 0) {
        return (
            <div className='grid items-center justify-center mt-10'>
                <h2> No tienes productos en el carrito </h2>
                <button className='btn btn-primary mt-2' onClick={() => navigate('/')}>Ir a ver productos</button>
            </div>
        )
    }

    return (
        <div className='flex flex-col px-4 mt-4' >
            <CartItems
                cart={cart}
                increaseItem={increaseItem}
                decreaseItem={decreaseItem}
                removeItem={removeItem}
            />
            <button className='btn btn-secondary mt-2' onClick={() => clearCart()}>Vaciar carrito</button>
            <button className='btn btn-primary mt-2' onClick={() => navigate('/checkout')}>Ir al checkout</button>
        </div>

    )
}

export default CartContainer
