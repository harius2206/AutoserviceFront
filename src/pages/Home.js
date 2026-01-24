import UIButton from "../components/UIButton";
import { useTranslation } from "react-i18next";

function Home() {
    const { t } = useTranslation();

    return (
        <div style={{ width: "100%", textAlign: "center", marginTop: "60px" }}>
            <h2>{t('home_title')}</h2>

            <div
                style={{
                    marginTop: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    alignItems: "center"
                }}
            >
                <UIButton to="/view/cars">{t('btn_cars')}</UIButton>
                <UIButton to="/view/owners">{t('btn_owners')}</UIButton>
                <UIButton to="/view/services">{t('btn_services')}</UIButton>
                <UIButton to="/view/orders">{t('btn_orders')}</UIButton>
            </div>
        </div>
    );
}

export default Home;