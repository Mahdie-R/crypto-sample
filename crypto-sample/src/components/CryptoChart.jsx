import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official"

const CryptoChart = ({cryptoId})=>{
    const options ={
        title :{text:`${cryptoId} Price History` },
        series:[
            {
                name:cryptoId,
                data:[62000,61000,63000,64000,62500] , 
            },
        ],
    xAxis: { categories: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"] },
    yAxis: { title: { text: "Price (USD)" } },
    chart: { type: "line", height: 400 },
  };

  return (
  <HighchartsReact highcharts={Highcharts} options={options} />
  )
}

export default CryptoChart;