import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    // Состояние для поля подписки на рассылку
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    function handleSubscribe(e) {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail('');
        }
    }

    return (
        <footer className="footer">
            <div className="wrap">
                
                {/* Верхняя часть футера: 4 колонки */}
                <div className="footer-grid">
                    
                    {/* 1. Колонка: Логотип и описание */}
                    <div className="footer-col">
                        <Link to="/" className="footer-logo">YOU</Link>
                        <p className="footer-desc">
                            Интернет-магазин нишевой и люксовой парфюмерии. 
                            Только оригинальные ароматы с доставкой по всей России.
                        </p>
                    </div>

                    {/* 2. Колонка: Навигация по разделам */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Разделы</h4>
                        <nav className="footer-nav">
                            <Link to="/catalog">Каталог</Link>
                            <Link to="/search">Бренды</Link>
                            <Link to="/offers">Акции</Link>
                            <Link to="/new-products">Новинки</Link>
                            <Link to="/map">Магазины</Link>
                        </nav>
                    </div>

                    {/* 3. Колонка: Покупателям и контакты */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Покупателям</h4>
                        <nav className="footer-nav">
                            <Link to="/profile">Личный кабинет</Link>
                            <Link to="/cart">Корзина</Link>
                            <a href="tel:+78005553535">8 (800) 555-35-35</a>
                            <a href="mailto:info@you-parfume.ru">info@you-parfume.ru</a>
                        </nav>
                    </div>

                    {/* 4. Колонка: Подписка на новости */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Узнавайте о новинках первыми</h4>
                        <p className="footer-sub-text">
                            Подпишитесь на рассылку и получите скидку 10% на первый заказ.
                        </p>

                        {subscribed ? (
                            <p className="subscribe-success">Спасибо за подписку!</p>
                        ) : (
                            <form className="footer-form" onSubmit={handleSubscribe}>
                                <input 
                                    type="email" 
                                    placeholder="Ваш Email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <button type="submit">→</button>
                            </form>
                        )}
                    </div>

                </div>

                {/* Нижняя полоса с копирайтом */}
                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} YOU. Все права защищены.</span>
                    <div className="footer-socials">
                        <a href="#telegram">Telegram</a>
                        <a href="#vk">ВКонтакте</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;