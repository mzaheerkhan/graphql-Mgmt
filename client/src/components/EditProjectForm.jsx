import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { GET_PROJECT } from "../queries/projectQueries";
import { UPDATE_PROJECT } from "../mutations/projectMutations";

export default function EditProjectForm({ project }) {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [status, setStatus] = useState(() => {
    switch (project.status) {
      case "Not Started":
        return "new";
      case "In Progress":
        return "progress";
      case "Completed":
        return "completed";
      default:
        throw new Error(`Unknown status: ${project.status}`);
    }
  });

  const [updateProject] = useMutation(UPDATE_PROJECT, {
    variables: { id: project.id, name, description, status },
    refetchQueries: [{ query: GET_PROJECT, variables: { id: project.id } }],
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name || !description || !status) {
      return alert("Please fill out all fields");
    }
    // Important: call without positional args; variables already provided above
    updateProject();
  };

  return (
    <div className="mt-2 py-2">
      <h3 className="text-lg font-semibold mb-4">Update Project Details</h3>

      <form onSubmit={onSubmit} className="space-y-4">
  {/* Name */}
  <div className="form-control">
    <label htmlFor="name" className="label">
      <span className="label-text">Name</span>
    </label>
    <input
      type="text"
      id="name"
      className="input input-bordered w-full"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  </div>

  {/* Description */}
  <div className="form-control">
    <label htmlFor="description" className="label">
      <span className="label-text">Description</span>
    </label>
    <textarea
      id="description"
      className="textarea textarea-bordered w-full min-h-[120px]"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />
  </div>

  {/* Status */}
  <div className="form-control">
    <label htmlFor="status" className="label">
      <span className="label-text">Status</span>
    </label>
    <select
      id="status"
      className="select select-bordered w-full"
      value={status}
      onChange={(e) => setStatus(e.target.value)}
    >
      <option value="new">Not Started</option>
      <option value="progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>
  </div>

  <button type="submit" className="btn btn-primary w-full">
    Submit
  </button>
</form>

    </div>
  );
}
