import {useState , useEffect } from "react"
import { useNavigate } from "react-router-dom";
import CryptoCard from "./CryptoCard"
import fetchAssets from "../api/coincap";


const CryptoList =()=>{

const [ assets , setAssets ] = useState([]);
const [loading , setLoading ] = useState(true);
const [error , setError ] = useState(null);
const navigate = useNavigate();

    useEffect(()=> {
        fetchAssets(30)
        .then((data) => {
            setAssets(data);

        })
        .catch((err) => {
            console.log(err);
            setError("Unable to load data ");

        })

    .finally(()=> setLoading(false));
    }, []);
      if (loading) return <div>Loading…</div>;
  if (error) return <div>{error}</div>;


    return(
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
         {assets.map((asset) => (
        <CryptoCard
          key={asset.id}
          name={asset.name}
          symbol={asset.symbol}
          price={Number(asset.priceUsd)}
          onClick={() => navigate(`/details/${asset.id}`)}
        />
            ))}

        </div>


    );
};
export default CryptoList;