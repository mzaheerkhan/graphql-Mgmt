import {useQuery,useMutation} from "@apollo/client/react";
import { GET_CLIENTS } from "../queries/clientQueries";
import { IoAddSharp } from "react-icons/io5";
import { RiDeleteBin5Line } from "react-icons/ri";
import { Link } from "react-router-dom";
import { DELETE_CLIENT } from "../mutations/clientMutations";
import Project from "./Project";
import { GET_PROJECTS } from "../queries/projectQueries";



const Client = () => {
    const {loading ,error,data} = useQuery(GET_CLIENTS)
    const [deleteClient] = useMutation(DELETE_CLIENT,{
         refetchQueries: [{ query: GET_CLIENTS }, { query: GET_PROJECTS }],
    })
    const handleDelete = (id) => {
     window.confirm("Are you sure you want to delete this client?") &&
            deleteClient({variables:{id}})
            refetchQueries([{query:GET_CLIENTS},{query:GET_PROJECTS}])
    }
    if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <div className="p-4 flex flex-col">
        <h2 className="text-2xl font-bold mb-4 mx-auto">Clients & Projects</h2>
        <div className="flex gap-2 items-center justify-end ">
 <Link to="/add-client" className="btn btn-primary "><IoAddSharp className="h-4 w-4 font-bold" />Client</Link>
        <Link to="/add-project" className="btn btn-primary"><IoAddSharp className="h-4 w-4 font-bold" />Project</Link>
        </div>
       
        <Project />
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr className="text-center">
              <th>Name</th>
              <th>Email</th>
              <th>phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.clients.map((client) => (
              <tr key={client.id} className="text-center">
                <td className="capitalize">{client.name}</td>
                <td>{client.email}</td>
                <td>{client.phone}</td>
                <td>

                    <button className="align-middle text-red-600 btn-grow " onClick={()=>handleDelete(client.id)}><RiDeleteBin5Line className="h-5 w-5" /></button>
                </td>
              </tr>
            ))}
            
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Client;
