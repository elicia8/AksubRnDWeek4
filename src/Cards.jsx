import { useEffect, useState } from "react";
import "./Cards.css"

export default function Cards() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch("https://fakestoreapi.com/products");
                const data = await response.json();
                setProducts(data);
                console.log(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }
        fetchData();
    }, []);
    return (
        <ul className="cards-container">
            {loading ? (
                <p>Loading...</p>
            ) : (
                products.map((product) => (
                    <li key={product.id} className="card">
                        <img src={product.image} alt={product.title} />
                        <p>{product.category}</p>
                        <h4>{product.title}</h4>
                        <p>{product.price}</p>
                    </li>
                ))
            )}
        </ul>
    )
}