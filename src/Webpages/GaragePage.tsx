import NavBar from "../Components/HomePage/NavBar/NavBar";
import CarSelect from "../Components/GaragePage/CarSelect/CarSelect";
import GaragePhoto from "../Components/GaragePage/GaragePhoto/GaragePhoto";

function Homepage() {
return (
    <>
    <header> <NavBar /> </header>
    <main className="garage-body">   
        <GaragePhoto/> 
        <CarSelect/>
    </main>
    </>
);
}

export default Homepage