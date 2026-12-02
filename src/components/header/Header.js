//импорт файла со стилями
import './Header.css';

//импорт иконок
import map from './map.png';
import iconOne from './iconOne.png';
import iconTwo from './iconTwo.png';
import iconThree from './iconThree.png';

import { Link } from 'react-router-dom';

function Header() {
    return (
        <div className="header">
            <div className="wrap">

                {/* Верхняя строка меню */}
                <div className="menuUp">

                    <Link to='/map'>
                        <div className="map">
                            <img src={map} alt="Иконка локации" />
                            <span>Москва</span>
                        </div>
                    </Link>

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
                        <a href="#"><img src={iconThree} alt="Корзина" /></a>
                    </div>
                </div>


                {/* Нижняя строка */}
                <nav className="menuDown">
                    <a href="#">каталог</a>
                    <a href="#">бренды</a>
                    <a href="#">акции</a>
                    <a href="#">магазины</a>
                    <a href="#">новинки</a>
                </nav>

            </div>
        </div>

    )
}

export default Header;