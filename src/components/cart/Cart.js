/* КОРЗИНА */

//Для изменения состояния
import { useState } from 'react';
//Для перехода на другие страницы
import { Link } from 'react-router-dom';
//Стили для корзины
import './Cart.css';

//передаем через пропсы из App: 
// cart - массив товаров, которые были нажаты "Добавить в коризну"
// removeFromCart - удаляет товар из массива
// setCart - для очистки корзины после оформления заказа
function Cart({ cart, removeFromCart, setCart }) {
    
    //это переключатель оформления заказа - false:не оформлен, true:оформлен
    const [formed, setFormed] = useState(false);

    //cчитаем общую сумму через reduce - из cart по очереди берем товары и складываем цену по ключу price (item.price), начало отсчета 0
    const totalSum = cart.reduce((sum, item) => sum + item.price, 0);

    //когда нажимается "Оформить заказ", меняем переключатель и очищаем корзину
    function orderMySet() {
        setFormed(true);
        setCart([]);
    }

    //если заказ оформлен
    if (formed === true) {
        return (
            <div className="cart-page">
                <div className="wrap" style={{ textAlign: "center", padding: "60px 0" }}>
                    <h1>Заказ оформлен!</h1>
                    <p>Спасибо за покупку в магазине YOU.</p>
                    <Link to="/catalog" className="to-catalog">В каталог</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="wrap">
                <Link to="/" className="back-title">← На главную</Link>
                <h1 className="cart-page-title">Корзина ({cart.length})</h1>

                {/* Если количество товаров равно 0, то выполняется первая часть, если добавляется товар, то вторая часть */}
                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <p>Корзина пуста</p>
                        <Link to="/catalog" className="to-catalog">Перейти в каталог</Link>
                    </div>
                ) : (
                    <div className="cart-list">

                        {/* Список товаров в корзине */}
                        <div className="cart-product-list">
                            {/* Берем каждый товар item из списка массива cart */}
                            {cart.map((item, index) => (
                                <div key={index} className="cart-product">
                                    <img src={item.image} alt={item.name} className="cart-product-img"/>
                                    <div className="cart-product-info">
                                        <span className="cart-product-brand">{item.brand}</span>
                                        <h3 className="cart-product-name">{item.name}</h3>
                                    </div>
                                    {/* .toLocaleString() - раскладывает по десяткам, сотням, тысячам */}
                                    <span className="cart-product-price">{item.price.toLocaleString()} ₽</span>
                                    {/* Кнопка удаления, которая срабатывает при нажатии на крестик и удаляет по индексу */}
                                    <button className="cart-remove-cross" onClick={() => removeFromCart(index)}>✕</button>
                                </div>
                            ))}
                        </div>

                        {/* Итоговая сумма  */}
                        <div className="cart-total-sum">
                            <h3>Итого: {totalSum.toLocaleString()} ₽</h3>
                            {/* При нажатии включает функцию выше с переключением false на true */}
                            <button className="orderMySet" onClick={ orderMySet }>Оформить заказ</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;