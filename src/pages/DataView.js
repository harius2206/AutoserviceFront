import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {getOrders, getServices, getTransports, getUsers} from "../api/api";
import Card from "../components/Card";

import CarFilters from "../components/Filters/CarFilters";
import ServiceFilters from "../components/Filters/ServiceFilters";

function DataView() {
    const {type} = useParams();

    const [data, setData] = useState([]);
    const [allCars, setAllCars] = useState([]);
    const [brands, setBrands] = useState([]);

    const [activeFilter, setActiveFilter] = useState(null);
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

    const title = titles[type];
    const fetcher = fetchMap[type];

    const priceRanges = [
        {label: "<100", min: 0, max: 100},
        {label: "100–500", min: 100, max: 500},
        {label: "1000–2000", min: 1000, max: 2000},
        {label: "2000–5000", min: 2000, max: 5000},
        {label: "5000<", min: 5000, max: 999999},
    ];

    const loadData = async (filter = null) => {
        setLoading(true);

        try {
            let res;

            // Фільтр транспорту
            if (type === "cars" && filter) {
                res = await fetch(`http://127.0.0.1:8000/transport/?brand=${filter}`)
                    .then(r => r.json());
            } else if (type === "services" && filter) {
                res = await fetch(
                    `http://127.0.0.1:8000/service/?price_min=${filter.min}&price_max=${filter.max}`
                ).then(r => r.json());
            } else {
                res = await fetcher();
            }

            if (!Array.isArray(res)) res = [];

            setData(res);

            if (type === "cars" && filter === null) {
                setAllCars(res);
                setBrands([...new Set(res.map(car => car.brand))]);
            }

        } catch (err) {
            console.error(err);
        }

        setLoading(false);
    };

    useEffect(() => {
        setActiveFilter(null);
        loadData(null);
    }, [type]);

    return (
        <div style={{maxWidth: 1000, margin: "0 auto", padding: "20px"}}>
            <h1 style={{textAlign: "center"}}>{title}</h1>

            {type === "cars" && (
                <CarFilters
                    brands={brands}
                    active={activeFilter}
                    onSelect={(brand) => {
                        setActiveFilter(brand);
                        loadData(brand);
                    }}
                />
            )}
            {type === "services" && (
                <ServiceFilters
                    ranges={priceRanges}
                    active={activeFilter}
                    onSelect={(range) => {
                        setActiveFilter(range ? range.label : null);
                        loadData(range);
                    }}
                />
            )}
            {loading && <h3 style={{textAlign: "center"}}>Завантаження...</h3>}
            {!loading && data.length === 0 && (
                <p style={{textAlign: "center"}}>Немає даних</p>
            )}
            {data.map((item) => (
                <Card
                    key={item.id}
                    title={`${title} №${item.id}`}
                    data={item}
                />
            ))}
        </div>
    );
}

export default DataView;
