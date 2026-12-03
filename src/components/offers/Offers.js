import { Link } from 'react-router-dom';
// Импортируем ваш готовый JSON с акциями (проверьте путь до файла)
import adsData from '../sectiontwo/adsData.json';
import './Offers.css';

function Offers() {
    // Достаем массив акций из JSON
    const allOffers = adsData.ads;

    return (
        <div className="offers-page">
            <div className="wrap">

                {/* Кнопка возврата на главную */}
                <div className="back-page">
                    <Link to="/" className="back-title">← Назад на главную</Link>
                </div>

                {/* Заголовок страницы со счетчиком */}
                <h1 className="offers-page-title">
                    Акции и спецпредложения <span className="offers-counter">({allOffers.length})</span>
                </h1>

                {/* Сетка всех акций */}
                <div className="offers-page-grid">
                    {allOffers.map((ad) => (
                        <div key={ad.id} className="offer-item-card">
                            <div className="offer-item-img">
                                <img src={ad.image} alt={ad.title} />
                            </div>
                            <div className="offer-item-info">
                                <h3 className="offer-item-title">{ad.title}</h3>
                                <span className="offer-item-date">{ad.date}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Offers;