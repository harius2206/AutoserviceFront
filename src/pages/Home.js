import UIButton from "../components/UIButton";

function Home() {
    return (
        <div style={{ width: "100%", textAlign: "center", marginTop: "60px" }}>
            <h2>Перегляд даних</h2>

            <div
                style={{
                    marginTop: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    alignItems: "center"
                }}
            >
                <UIButton to="/view/cars">Автомобілі</UIButton>
                <UIButton to="/view/owners">Власники</UIButton>
                <UIButton to="/view/services">Послуги</UIButton>
                <UIButton to="/view/orders">Замовлення</UIButton>
            </div>
        </div>
    );
}


export default Home;
