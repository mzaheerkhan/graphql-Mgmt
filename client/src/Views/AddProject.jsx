import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client/react";
import toast from "react-hot-toast";
import { FaList } from "react-icons/fa";
import FormContainer from "../components/FormContainer";

import { ADD_PROJECT } from "../mutations/projectMutations";
import { GET_PROJECTS } from "../queries/projectQueries";
import { GET_CLIENTS } from "../queries/clientQueries";

const AddProject = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "new",
    clientId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [addProject] = useMutation(ADD_PROJECT, {
    refetchQueries: [{ query: GET_PROJECTS }],
  });

  const { loading, error, data } = useQuery(GET_CLIENTS);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.status || !formData.clientId) {
      return alert("Please fill all the fields");
    }

    await addProject({ variables: { ...formData } });

    toast.success("Project added successfully");
    navigate("/");

    setFormData({
      name: "",
      description: "",
      status: "new",
      clientId: "",
    });
  };

  if (loading) return <p>Loading clients...</p>;
  if (error) return <p>Something went wrong</p>;

  return (
    <div className="p-4 flex flex-col">
      <Link to="/" className="btn btn-ghost mr-auto">
        ← Go Back
      </Link>
      <h2 className="text-2xl font-semibold mb-4 mx-auto flex items-center gap-2">
        <FaList /> Add Project
      </h2>

      <FormContainer>
        <form className="space-y-2" onSubmit={handleSubmit}>
          {/* Name */}
          <label className="label">
            <span className="label-text">Project Name</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter project name"
            className="input input-bordered w-full"
          />

          {/* Description */}
          <label className="label">
            <span className="label-text">Description</span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter description"
            className="textarea textarea-bordered w-full"
          />

          {/* Status */}
          <label className="label">
            <span className="label-text">Status</span>
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="select select-bordered w-full"
          >
            <option value="new">Not Started</option>
            <option value="progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Client */}
          <label className="label">
            <span className="label-text">Client</span>
          </label>
          <select
            name="clientId"
            value={formData.clientId}
            onChange={handleChange}
            className="select select-bordered w-full"
          >
            <option value="">Select Client</option>
            {data.clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <button className="btn btn-primary mt-4 w-full" type="submit">
            Submit
          </button>
        </form>
      </FormContainer>
    </div>
  );
};

export default AddProject;
