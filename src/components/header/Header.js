//импорт файла со стилями
import './Header.css';

//импорт иконок
import map from './map.png';
import iconOne from './iconOne.png';
import iconTwo from './iconTwo.png';
import iconThree from './iconThree.png';

//хук для перехода при нажатии на ссылку
import { Link } from 'react-router-dom';

function Header({ count }) {
    return (
        <div className="header">
            <div className="wrap">

                {/* Верхняя строка меню */}
                <div className="menuUp">

                    {/* Иконка КАРТА */}
                    <Link to='/map'>
                        <div className="map">
                            <img src={map} alt="Иконка локации" />
                            <span>Москва</span>
                        </div>
                    </Link>

                    {/* Логотип YOU */}
                    <Link to='/' className="brandName">
                        <p>YOU</p>
                    </Link>

                    {/* Три иконки вверху справа */}
                    <div className="signs">
                        {/* Иконка лупы для поиска */}
                        <Link to="/search"><img src={iconOne} alt="Поиск" /></Link>
                        {/* Иконка человечка для профиля */}
                        <Link to="/profile"><img src={iconTwo} alt="Профиль" /></Link>
                        {/* Иконка корзинки для покупок */}
                        <Link to="/cart" className='cart-link'>
                            <img src={iconThree} alt="Корзина" />
                            {count > 0 && <span className="cart-count">{count}</span>}
                        </Link>
                    </div>
                </div>

                {/* Нижняя строка */}
                <nav className="menuDown">
                    <Link to="/catalog">каталог</Link>
                    <Link to="/search">бренды</Link>
                    <Link to="/offers">акции</Link>
                    <Link to="/map">магазины</Link>
                    <Link to="/new-products">новинки</Link>
                </nav>

            </div>
        </div>

    )
}

export default Header;