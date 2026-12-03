import { Link } from 'react-router-dom';
import data from '../section/parfumes.json';
import './NewProducts.css';

function NewProducts({ addToCart }) {
    // Разворачиваем копию массива, чтобы самые свежие поступления были сверху
    /* const newParfumes = [...data.parfumes].reverse(); */

    const newParfumes = data.parfumes.filter((item) => item.isNew);

    return (
        <div className="newProducts-page">
            <div className="wrap">

                {/* Кнопка возврата на главную */}
                <div className="back-page">
                    <Link to="/" className="back-title">← Назад на главную</Link>
                </div>

                {/* Заголовок страницы со счетчиком */}
                <h1 className="newProducts-page-title">
                    Новинки <span className="newProducts-counter">({newParfumes.length})</span>
                </h1>

                {/* Сетка карточек новинок */}
                <div className="newProducts-grid">
                    {newParfumes.map((item, index) => (
                        <div key={index} className="product-card">
                            
                            <Link 
                                to={`/product/${`${item.brand}-${item.name}`.toLowerCase().replace(/[\s/]+/g, '-')}`} 
                                className="product-link"
                            >
                                <div className="image-parfumes">
                                    <img src={item.image} alt={`${item.brand} ${item.name}`} />
                                </div>

                                <div className="information">
                                    <span className="brand">{item.brand}</span>
                                    <span className="name">{item.name}</span>
                                    <span className="volume">{item.volume} ml</span>
                                    <div className="stars">{item.feedback}</div>
                                    <span className="price">{item.price.toLocaleString()} ₽</span>
                                </div>
                            </Link>

                            <button className="shopCart" onClick={() => addToCart(item)}>В корзину</button>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default NewProducts;