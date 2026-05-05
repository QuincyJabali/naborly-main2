import Navbar from "./Navbar";
import ShowProducts from "./ShowProducts";

const Home = () => {
    return(
        <div>
            <Navbar/>
            <h1>Welcome to the Home Page</h1>
            <p>This is a simple home page for the React application.</p>
            <ShowProducts/>
        </div>
    )
}
export default Home;