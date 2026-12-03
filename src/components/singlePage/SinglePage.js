//прикрепляю импорт стилей
import './SinglePage.css';

//импорт изменения состояний
import { useState } from 'react';

//импорт для перехода по ссылкам
import { Link, useParams } from 'react-router-dom';

//Хук useParams нужен для получения динамических параметров из текущего URL в React-приложениях. Он возвращает объект с парами ключ: значение, заданных при описании маршрута.

//получить JSON файл 
import data from '../section/parfumes.json';

function SinglePage({ addToCart }) {

    //с помощью хука беру название духов из адресной строки
    const { parfumeName } = useParams();

    //ищу в JSON конкретное название духов, котрое совпадает с названием из адреса
    const singleProduct = data.parfumes.find(
        (item) => `${item.brand}-${item.name}`.toLowerCase().replace(/[\s/]+/g, '-') === parfumeName
    );

    //если такого товара нет в наличии
    if (!singleProduct) {
        return (
            <div className="singleProduct-page">
                <div className="wrap">
                    <Link to="/" className="back-title">Вернуться на главную</Link>
                    <h2 style={{ marginTop: '30px' }}>Товар не найден</h2>
                </div>
            </div>
        )
    }

    return (
                <div className="singleProduct-page">
            <div className="wrap">

                {/* Кнопка возврата */}
                <div className="back-page">
                    <Link to={-1} className="back-title">← Назад в каталог</Link>
                </div>

                {/* Двухколоночная сетка товара */}
                <div className="single-grid">
                    
                    {/* Левая колонка: Фото флакона */}
                    <div className="single-image">
                        <img src={singleProduct.image} alt={singleProduct.name} />
                    </div>

                    {/* Правая колонка: Подробная информация */}
                    <div className="single-info">
                        <span className="single-brand">{singleProduct.brand}</span>
                        <h1 className="single-name">{singleProduct.name}</h1>
                        <div className="single-rating">{singleProduct.feedback}</div>

                        <p className="single-price">{singleProduct.price.toLocaleString()} ₽</p>

                        {/* Выбор объема */}
{/*                         <div className="single-volumes">
                            <span className="volume-label">Объем:</span>
                            <div className="volume-buttons">
                                {['30 ml', '50 ml', '100 ml'].map((vol) => (
                                    <button 
                                        key={vol}
                                        className={selectedVolume === vol ? 'vol-btn active' : 'vol-btn'}
                                        onClick={() => setSelectedVolume(vol)}
                                    >
                                        {vol}
                                    </button>
                                ))}
                            </div>
                        </div> */}

                        {/* Характеристики из JSON */}
                        <div className="single-specs">
                            <div className="spec-row">
                                <span className="spec-label">Страна-производитель:</span>
                                <span className="spec-value">{singleProduct.country}</span>
                            </div>
                            <div className="spec-row">
                                <span className="spec-label">Группа ароматов:</span>
                                <span className="spec-value">{singleProduct.family}</span>
                            </div>
                            <div className="spec-row">
                                <span className="spec-label">Основные ноты:</span>
                                <span className="spec-value">{singleProduct.notes}</span>
                            </div>
                        </div>

                        {/* Описание */}
                        <div className="single-description">
                            <h3>Об аромате</h3>
                            <p>{singleProduct.description}</p>
                        </div>

                        <button className="single-buy-btn" onClick={() => addToCart(singleProduct)}>В корзину</button>
                    </div>

                </div>

            </div>
        </div>
    )
};

export default SinglePage;