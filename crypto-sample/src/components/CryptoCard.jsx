import {Card , CardContent , Typography } from "@mui/material";

const CryptoCard = ({ name , price , symbol , onClick })=>{
    return (
        <Card 
        onClick={onClick}
        className="cursor-pointer">
    <CardContent className="text-center" >
        <Typography variant="h6" className="text-gray-800">
            {name} ({symbol})
        </Typography>
        <Typography variant="h5" className="font-bold">
            ${price.toLocaleString()}
        </Typography>
        </CardContent>
        </Card>
    );
};
export default CryptoCard;