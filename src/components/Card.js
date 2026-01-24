import React from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";

const CardWrapper = styled.div`
    border: 1px solid #ccc;
    padding: 16px;
    border-radius: 12px;
    margin: 16px 0;
    background: #ffffff;
    box-shadow: 0 2px 6px rgba(0,0,0,0.08);
`;

const Title = styled.h2`
    margin: 0 0 12px 0;
    border-bottom: 1px solid #eee;
    padding-bottom: 6px;
`;

const Field = styled.div`
    margin-bottom: 10px;
`;

const FieldTitle = styled.div`
    font-weight: bold;
    margin-bottom: 3px;
`;

export default function Card({ title, data }) {
    const { t } = useTranslation();

    if (!data) return <CardWrapper>{t('card_no_data')}</CardWrapper>;

    const filterIds = (obj) => {
        if (obj === null || obj === undefined) return obj;

        if (Array.isArray(obj)) {
            return obj.map(filterIds);
        }

        if (typeof obj === "object") {
            return Object.fromEntries(
                Object.entries(obj)
                    .filter(([key]) => key !== "id")
                    .map(([key, value]) => [key, filterIds(value)])
            );
        }

        return obj;
    };

    const cleanData = filterIds(data);

    const renderValue = (value) => {
        if (value === null || value === undefined) return "—";

        if (typeof value !== "object") return String(value);

        if (Array.isArray(value)) {
            return (
                <div style={{ marginLeft: "14px" }}>
                    {value.map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                margin: "6px 0",
                                padding: "6px",
                                borderLeft: "2px solid #ddd",
                            }}
                        >
                            {renderValue(item)}
                        </div>
                    ))}
                </div>
            );
        }

        return (
            <div style={{ marginLeft: "12px", padding: "4px 0" }}>
                {Object.entries(value).map(([key, val]) => (
                    <Field key={key}>
                        <FieldTitle>{key}:</FieldTitle>
                        {renderValue(val)}
                    </Field>
                ))}
            </div>
        );
    };


    return (
        <CardWrapper>
            {title && <Title>{title}</Title>}

            {Object.entries(cleanData).map(([key, value]) => (
                <Field key={key}>
                    <FieldTitle>{key}:</FieldTitle>
                    {renderValue(value)}
                </Field>
            ))}
        </CardWrapper>
    );
}