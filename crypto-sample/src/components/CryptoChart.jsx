import { useEffect, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official"
import { fetchAssetHistory } from "../api/coincap";

const CryptoChart = ({cryptoId})=>{

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAssetHistory(cryptoId, "h1")  // or "d1", "h8", etc.
      .then((data) => {
        setHistory(data);
      })
      .catch((err) => {
        console.error(err);
        setError("Couldn't load history");
      })
      .finally(() => setLoading(false));
  }, [cryptoId]);

  if (loading) return <div>Loading chart…</div>;
  if (error) return <div>{error}</div>;


    // Prepare data for Highcharts: x-axis (dates), y-axis (price)
  const categories = history.map((point) => new Date(point.time).toLocaleString());
  const prices = history.map((point) => Number(point.priceUsd));
  

  const options = {
    title: { text: `${cryptoId} Price History` },
    xAxis: { categories, title: { text: "Time" } },
    yAxis: { title: { text: "Price (USD)" } },
    series: [
      {
        name: cryptoId,
        data: prices,
      },
    ],
    chart: { type: "line", height: 400 },
  };

  return (
  <HighchartsReact highcharts={Highcharts} options={options} />
  )
}

export default CryptoChart;