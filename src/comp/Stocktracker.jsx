import { useState, useEffect } from "react";
import './Stocktracker.css';
function Stocktracker() {
    const [symbol, setSymbol] = useState("");
    const [stockData, setStockData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const apiKey = "M06BZWC6ZVXPS96T";
    async function fetchStock() {
        if (!symbol) {
            return;
        }
        setIsLoading(true);
        try {
            const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;
            const response = await fetch(url);
            const data = await response.json();
            const quote = data["Global Quote"];
            if (quote) {
                setStockData({
                    symbol: quote["01. symbol"],
                    price: parseFloat(quote["05. price"]),
                    change: parseFloat(quote["09. change"])
                });
            }
            else {
                alert("Stock not found or API limit reached");
                setStockData(null);

            }
        }
        catch (error) {
            Console.error("Error: ", error);
        }
        setIsLoading(false);
    }
    return (
        <>
            <div className="stock-container">
                <h1>Wall Street Tracker using React</h1>
                <div className="search-box">
                    <input type="text" placeholder="Enter a symbol" className="stock-input" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
                    <button className="search-btn" onClick={fetchStock}>
                        {isLoading ? "Searching..." : "Get Price"}
                    </button>
                </div>
                {stockData && (

                    <div className="result-card">
                        <h2 className="symbol">{stockData.symbol}</h2>
                        <h3 className={`price ${stockData.change >= 0 ? "positive" : "negative"}`}>
                            ${stockData.price.toFixed(2)}
                        </h3>
                        <p style={{ color: '#ccc' }}>
                            {stockData.change >= 0 ? "▲" : "▼"}{stockData.change}Today
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}
export default Stocktracker;