import { useParams, useNavigate } from "react-router-dom";
import CryptoChart from "../components/CryptoChart";
import { Button } from "@mui/material";

const Details =()=> {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Button variant="outlined" onClick={() => navigate("/")}>
        ⬅ Back
      </Button>
      <h1 className="text-2xl font-bold text-gray-800 mt-4 capitalize">{id} Price Chart</h1>
      <div className="mt-6">
        <CryptoChart cryptoId={id} />
      </div>
    </div>
  );
}
export default Details;