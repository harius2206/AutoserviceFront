// src/pages/DataView.js
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getOrders, getServices, getTransports, getUsers } from "../api/api";
import Card from "../components/Card";

function DataView() {
    const { type } = useParams();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const titles = {
        cars: "Автомобілі",
        owners: "Власники",
        services: "Послуги",
        orders: "Замовлення",
    };

    const fetchMap = {
        cars: getTransports,
        owners: getUsers,
        services: getServices,
        orders: getOrders,
    };

    const title = titles[type] || "Дані";
    const fetcher = fetchMap[type];

    useEffect(() => {
        setLoading(true);

        if (fetcher) {
            fetcher()
                .then((res) => {
                    if (!Array.isArray(res)) {
                        console.warn("API повернув не масив:", res);
                        setData([]);
                    } else {
                        setData(res);
                    }
                })
                .catch((err) => console.error("API Error:", err))
                .finally(() => setLoading(false));
        } else {
            // If no fetcher (unknown type), stop loading
            setLoading(false);
            setData([]);
        }
    }, [type, fetcher]);

    if (loading) return <h2 style={{ textAlign: "center" }}>Завантаження...</h2>;

    return (
        <div style={{ padding: "20px 0" }}>
            {/* Centered container with horizontal gaps */}
            <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 16px" }}>
                <h1 style={{ textAlign: "center" }}>{title}</h1>

                {data.length === 0 && (
                    <p style={{ textAlign: "center" }}>Немає даних.</p>
                )}

                {data.map((item) => (
                    <Card
                        key={item.id || Math.random()}
                        title={item.id ? `${title} №${item.id}` : title}
                        data={item}
                    />
                ))}
            </div>
        </div>
    );
}


export default DataView;
