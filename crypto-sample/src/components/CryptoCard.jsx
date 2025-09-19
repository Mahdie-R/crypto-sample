import {Card , CardContent , Typography } from "@mui/material";

const CryptoCard = ({ name , price , symbol , onClick })=>{
    return (
        <Card 
        onClick={onClick}
    className="cursor-pointer transition transform hover:scale-105 hover:shadow-lg rounded-2xl"
    >
 <CardContent className="flex flex-col items-center text-center p-6">
        <Typography variant="h6" className="font-semibold text-gray-800">
            {name} ({symbol})
        </Typography>
        <Typography variant="h5" className="mt-2 text-blue-600 font-bold">
            ${price.toLocaleString()}
        </Typography>
        </CardContent>
        </Card>
    );
};
export default CryptoCard;