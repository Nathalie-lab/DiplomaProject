import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

function Cart({ cart, removeFromCart, setCart }) {
    const [done, setDone] = useState(false);

    // Считаем общую сумму через reduce
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    function checkout() {
        setDone(true);
        setCart([]);
    }

    if (done) {
        return (
            <div className="cart-page">
                <div className="wrap" style={{ textAlign: 'center', padding: '60px 0' }}>
                    <h1>Заказ оформлен!</h1>
                    <p>Спасибо за покупку в магазине YOU.</p>
                    <Link to="/catalog" className="go-catalog-btn">В каталог</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="wrap">
                <Link to="/" className="back-title">← На главную</Link>
                <h1 className="cart-page-title">Корзина ({cart.length})</h1>

                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <p>Корзина пуста</p>
                        <Link to="/catalog" className="go-catalog-btn">Перейти в каталог</Link>
                    </div>
                ) : (
                    <div className="cart-grid">
                        {/* Список товаров */}
                        <div className="cart-items-list">
                            {cart.map((item, index) => (
                                <div key={index} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item-img" />
                                    <div className="cart-item-info">
                                        <span className="cart-item-brand">{item.brand}</span>
                                        <h3 className="cart-item-name">{item.name}</h3>
                                    </div>
                                    <span className="cart-item-price">{item.price.toLocaleString()} ₽</span>
                                    <button className="cart-remove-btn" onClick={() => removeFromCart(index)}>✕</button>
                                </div>
                            ))}
                        </div>

                        {/* Итого */}
                        <div className="cart-summary">
                            <h3>Итого: {total.toLocaleString()} ₽</h3>
                            <button className="checkout-btn" onClick={checkout}>Оформить заказ</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;