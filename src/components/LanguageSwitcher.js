import React from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const Select = styled.select`
  padding: 5px;
  border-radius: 4px;
  border: 1px solid #ccc;
  background: #333;
  color: white;
  cursor: pointer;
`;

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (event) => {
        i18n.changeLanguage(event.target.value);
    };

    return (
        <Select onChange={changeLanguage} value={i18n.language}>
            <option value="ua">UA</option>
            <option value="en">EN</option>
        </Select>
    );
};

export default LanguageSwitcher;