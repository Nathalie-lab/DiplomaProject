//для перехода по страничкам
import { Link } from 'react-router-dom';

//импортируем общий JSON со всеми духами
import data from '../section/parfumes.json';

//импортирую стили для каталога
import './Catalog.css';

//через пропсы передела функцию для добавления в корзину товара
function Catalog({ addToCart }) {
    // всю копию массива со списками духов из JSON сортируем по алфавиту по имени бренда
    //.localeCompare - сравнивает два соседних товара и сравнивает названия
    const sortedParfumes = [...data.parfumes].sort((prev, next) => 
        prev.brand.localeCompare(next.brand)
    );
    
    return (
        <div className="catalog-page">
            <div className="wrap">

                {/* Кнопка возврата на главную страницу */}
                <div className="back-page">
                    <Link to="/" className="back-title">← Назад на главную</Link>
                </div>

                {/* Заголовок страницы*/}
                <h1 className="catalog-page-title">
                    Каталог <span className="catalog-counter">({sortedParfumes.length})</span>
                </h1>

                {/* Карточки товара по 4 карточки */}
                <div className="catalog-list">

                    {/* берется каждый продукт и для него делается карточка*/}
                    {sortedParfumes.map((product, index) => (
                        <div key={index} className="product-card">
                            
                            {/* Ссылка на развернутую страницу с каждым парфюмом */}
                            {/* название бренда и название духов склеиваются через "-", затем все переводится в маленькие буквы, все пробелы \s и косые черты / заменить на "-", что косая черта не ломала адрес сайта*/}
                            <Link to={`/product/${`${product.brand}-${product.name}`.toLowerCase().replace(/[\s/]+/g, '-')}`} className="product-link">

                                <div className="image-parfume">
                                    <img src={product.image} alt={`${product.brand} ${product.name}`} />
                                </div>

                                <div className="parfume-information">
                                    <span className="brand">{product.brand}</span>
                                    <span className="name">{product.name}</span>
                                    <span className="volume">{product.volume} ml</span>
                                    <div className="stars">{product.feedback}</div>
                                    <span className="price">{product.price.toLocaleString()} ₽</span>
                                </div>

                            </Link>

                            {/* Кнопка В КОРЗИНУ */}
                            <button className="shopCart" onClick={() => addToCart(product)}>В корзину</button>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Catalog;