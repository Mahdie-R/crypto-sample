import CryptoList from "../components/CryptoList";
const Home =()=>{
    return(

<div className="max-w-6xl mx-auto p-6">
    <h1 className="text-3xl font-bold gray-800 mb-6">💰 Crypto Prices</h1>
        <CryptoList />
</div>

    );
};
export default Home;