import { useNavigate } from "react-router-dom";
import CryptoCard from "./CryptoCard"

const mockData = [
  { id: "bitcoin", name: "Bitcoin", price: 62000, symbol: "BTC" },
  { id: "ethereum", name: "Ethereum", price: 3400, symbol: "ETH" },
  { id: "dogecoin", name: "Dogecoin", price: 0.12, symbol: "DOGE" },
];

const CryptoList =()=>{
    const navigate = useNavigate();
    return(
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.map((crypto)=>(
                <CryptoCard
                key={crypto.id}
                name={crypto.name}
                price={crypto.price}
                symbol={crypto.symbol}
                onClick={() =>navigate(`/details/${crypto.id}`)}
                />
            ))}

        </div>


    );
};
export default CryptoList;