import styled from "styled-components";
import { Link } from "react-router-dom";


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
    return (
        <HeaderContainer>
            <div>ПО "Автосервіс" Інформація про автомобільний сервіс</div>

            <Nav>
                <Link to="/">Про сайт</Link>
                <Link to="http://127.0.0.1:8000/admin/">Адмін панель</Link>
                <Link to="http://127.0.0.1:8000/api/schema/swagger-ui/#/">Swagger</Link>

            </Nav>
        </HeaderContainer>
    );
}

export default Header;
