import { Link } from 'react-router-dom';
// Импортируем ваш общий JSON со всеми духами (проверьте путь до файла)
import data from '../section/parfumes.json';
import './Catalog.css';

function Catalog({ addToCart }) {
    // 1. Делаем копию массива и сортируем духи по алфавиту (по бренду)
    const sortedParfumes = [...data.parfumes].sort((a, b) => 
        a.brand.localeCompare(b.brand)
    );

    return (
        <div className="catalog-page">
            <div className="wrap">

                {/* Кнопка возврата на главную */}
                <div className="back-page">
                    <Link to="/" className="back-title">← Назад на главную</Link>
                </div>

                {/* Заголовок страницы со счетчиком */}
                <h1 className="catalog-page-title">
                    Каталог <span className="catalog-counter">({sortedParfumes.length})</span>
                </h1>

                {/* Сетка карточек в формате как на вашей картинке */}
                <div className="catalog-grid">
                    {sortedParfumes.map((item, index) => (
                        <div key={index} className="product-card">
                            
                            {/* Ссылка на большую страницу товара (с защитой от слэша в L/12) */}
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

                            {/* Кнопка покупки */}
                            <button className="shopCart" onClick={() => addToCart(item)}>В корзину</button>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Catalog;