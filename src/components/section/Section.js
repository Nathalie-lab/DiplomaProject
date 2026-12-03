//импортирую стили для части с карточками духов
import './Section.css';

//импортирую данные из JSON-объекта
import parfumes from './parfumes.json';

//для перехода при нажатии 
import { Link } from 'react-router-dom';

function Section({ addToCart }) {
    //Получить данные из массива JSON из ключа parfumes
    /* const listOfParfumes = parfumes.parfumes; */

    const listOfParfumes = parfumes.parfumes.filter((item) => item.isNew);

    return (
        <div className="section" id="new-products">
            <div className="wrap">

                <h2 className="section-title">Новинки</h2>

                <div className="products">
                    {listOfParfumes.map((item, index) => (
                        <div key={index} className="product-card">

                            <Link
                                to={`/product/${`${item.brand}-${item.name}`.toLowerCase().replace(/[\s/]+/g, '-')}`}
                                state={{ product: item }}
                                className="product-link"
                            >

                                <div className="image-parfumes">
                                    <img src={item.image} alt={item.name} />
                                </div>

                            </Link>


                            <div className="information">
                                <span className="brand">{item.brand}</span>
                                <span className="name">{item.name}</span>
                                <span className="volume">{item.volume} ml</span>
                                <div className="stars">{item.feedback}</div>
                                <span className="price">{item.price.toLocaleString()} ₽</span>
                            </div>

                            <button className="shopCart" onClick={() => addToCart(item)}>В корзину</button>
                        </div>
                    ))}
                </div>

                <div className="buttonForNews">
                    <Link to="/new-products" className="news">
                        Еще больше новинок
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default Section;