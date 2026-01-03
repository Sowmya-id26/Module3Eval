import {useNavigate} from 'react-router-dom'
import { useState } from 'react'
function AddRestaurant(){
    const AddRestaurantname=()=>{
        const navigate=useNavigate()
        const [form, setForm]=useState(

        name="",
        address="",
        parking="",
        type="",
        image="https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"

    )
    }
    
    const handleChange=(e)=>{


    }
    return(
       <div>
         <h2>Admin Dashboard</h2>
         <input
         name="name"
         placeholder="Restaurantname"
         onChange={handleChange}/>
        <select name="type" 
        onChange={handleChange}>
            <option>Select Type</option>
            <option>Rajasthani</option>
            <option>Gujarati</option>
            <option>Mughlai</option>
            <option>Jain</option>
            <option>Thai</option>
            <option>North Indian</option>
            <option>South Indian</option>


            <select name='parking' onChange={handleChange}>
                <option value={yes}>Yes</option>
                <option value={no}>No</option>
            </select>

            
        </select>
       </div>
    )
}
export default AddRestaurant