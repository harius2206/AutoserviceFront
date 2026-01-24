import styled from "styled-components";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Імпорт хука
import LanguageSwitcher from "./LanguageSwitcher"; // Імпорт перемикача

const HeaderContainer = styled.header`
  background: black;
  color: white;
  padding: 14px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;
  align-items: center;

  a {
    color: white;
    text-decoration: none;
    font-size: 17px;
    transition: 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
`;

function Header() {
    const { t } = useTranslation(); // Використання хука

    return (
        <HeaderContainer>
            <div>{t('header_title')}</div>

            <Nav>
                <Link to="/">{t('nav_about')}</Link>
                <Link to="http://127.0.0.1:8000/admin/">{t('nav_admin')}</Link>
                <Link to="http://127.0.0.1:8000/api/schema/swagger-ui/#/">Swagger</Link>
                <LanguageSwitcher /> {/* Додаємо перемикач */}
            </Nav>
        </HeaderContainer>
    );
}

export default Header;