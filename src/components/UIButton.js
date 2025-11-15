import styled from "styled-components";
import { Link } from "react-router-dom";

const StyledButton = styled.button`
  background: #e0e0e0;
  border: none;
  padding: 14px 26px;
  width: 260px;
  font-size: 18px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s ease;
  text-align: center;

  &:hover {
    background: #d5d5d5;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0px);
    background: #c9c9c9;
  }
`;


function UIButton({ children, to, onClick, type = "button" }) {
    if (to) {
        return (
            <Link to={to} style={{ textDecoration: "none" }}>
                <StyledButton>{children}</StyledButton>
            </Link>
        );
    }

    return (
        <StyledButton onClick={onClick} type={type}>
            {children}
        </StyledButton>
    );
}

export default UIButton;
