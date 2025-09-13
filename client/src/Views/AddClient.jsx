import { useState, useEffect, use } from "react";
import { IoMdArrowBack } from "react-icons/io";
import { Link,useNavigate } from "react-router-dom";
import FormContainer from "../components/FormContainer";
import toast from "react-hot-toast";
import { useMutation } from "@apollo/client/react";
import {  GET_CLIENTS } from "../queries/clientQueries";
import { ADD_CLIENT } from "../mutations/clientMutations";


const AddClient = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  console.log(formData);
 const handleChange = (e) => {
    const { name, value } = e.target;      // <- uses name attr
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [addClient] = useMutation(ADD_CLIENT,{
   refetchQueries:[{query:GET_CLIENTS}]  
  })
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.email || !formData.phone){
      return alert('Please fill all the fields')
    }
    addClient({variables:{...formData}})
    setFormData({
      name: "",
      email: "",
      phone: "",
    })
toast.success('Client added successfully')
    navigate('/')

  }

  return (
    <div className=" p-4 flex flex-col ">
      <Link to="/" className="btn btn-ghost mr-auto">
        ← Go Back
      </Link>
      <h2 className="text-2xl font-semibold mb-4 mx-auto">Add Client</h2>
       <FormContainer >
      <form className="space-y-2" onSubmit={handleSubmit}>
       
          <label className="label">
            <span className="label-text">Name</span>
          </label>
          <input
            type="text"
            name="name"                      
            value={formData.name}             
            onChange={handleChange}
            placeholder="Enter name"
            className="input input-bordered w-full"
          />
          <label className="label">
          <span className="label-text">Email</span>
          </label>

           <input
            type="email"
            name="email"                     
            value={formData.email}           
            onChange={handleChange}
            placeholder="Enter email"
            className="input input-bordered w-full"
          />
          <label className="label">
            <span className="label-text">Phone</span>
          </label>
                   <input
            type="text"
            name="phone"                      
            value={formData.phone}           
            onChange={handleChange}
            placeholder="Enter phone"
            className="input input-bordered w-full"
          />

          <button className="btn btn-primary mt-4 w-full" type="submit">Submit</button>
        
      </form>
      </FormContainer>
    </div>
  );
};

export default AddClient;
