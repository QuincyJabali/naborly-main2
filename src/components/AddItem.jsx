import { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const AddItem = () => {
    let [item_name, setItemName] = useState("");
    let [item_cost, setItemCost] = useState("");
    let [item_category, setItemCategory] = useState("");
    let [item_description, setItemDescription] = useState("");
    let [item_image, setItemImage] = useState("");
    let [loading, setLoading] = useState("")
    let [success, setSuccess] = useState("")
    let [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait.....")
        setSuccess("")
        setError("")

        try {
            const product_data = new FormData()
            product_data.append("item_name", item_name);
            product_data.append("item_cost", item_cost);
            product_data.append("item_category", item_category);    
            product_data.append("item_description", item_description);
            product_data.append("item_image", item_image);

            const response = await axios.post("https://quincyj.alwaysdata.net/api/add_item", product_data);
            console.log(response)
            if (response.status === 200) {
                setSuccess(response.data.message)
                setLoading("")
                setError("")


            }

        } catch (error) {
            console.log(error.message)
            setLoading("")
            setError(error.message)
        }
    }

    return (
        <div>
            <Navbar />
            <div className="row justify-content-center mt-4">
                <div className="col-md-6 card shadow p-4">
                    <h2>Add Book</h2>
                    <h5 className="text-warning">{loading}</h5>
                    <h5 className="text-success">{success}</h5>
                    <h5 className="text-danger">{error}</h5>
                    <form onSubmit={handleSubmit}>
                        <input type="text"
                            placeholder="Product Name"
                            className="form-control"
                            value={item_name}
                            required
                            onChange={(e) => {
                                setItemName(e.target.value)
                            }}
                        />
                        <br />

                        <input type="number"
                            className="form-control"
                            placeholder="Enter cost"
                            value={item_cost}
                            required
                            onChange={(e) => {  
                                setItemCost(e.target.value)
                            }}
                        />
                        <br />

                        <select
                            className="form-select"
                            value={item_category}
                            required
                            onChange={(e) => {
                                setItemCategory(e.target.value)
                            }}
                        >
                            <option value="">Select category</option>
                            <option value="clothing">Clothing</option>
                            <option value="electronics">Electronics</option>
                            <option value="powertools">Power Tools</option>
                            <option value="kitchen">Kitchen</option>
                            <option value="cameras">Cameras</option>
                            <option value="sports">Sports</option>
                            <option value="music">Music</option>
                            <option value="books">Books</option>
                            <option value="gardening">Gardening</option>
                            <option value="toys">Toys</option>
                            <option value="others">Others</option>
                        </select>
                        <br />

                        <textarea
                            className="form-control"
                            rows="5"
                            placeholder="Enter product description"
                            value={item_description}
                            required
                            onChange={(e) => {
                                setItemDescription(e.target.value)
                            }}
                        ></textarea>
                        <br />

                        <label htmlFor="" className="form-label" >
                            Product image
                        </label>
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            required
                            onChange={(e) => {
                                setItemImage(e.target.files[0])
                            }}
                        />
                        <br />

                        <button className="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddItem;
