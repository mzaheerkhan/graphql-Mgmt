import { useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import { DELETE_PROJECT } from '../mutations/projectMutations';
import { GET_PROJECTS } from '../queries/projectQueries';
import { useMutation } from '@apollo/client/react';
import { toast } from 'react-hot-toast';

export default function DeleteProjectButton({ projectId }) {
  const navigate = useNavigate();

 const [deleteProject] = useMutation(DELETE_PROJECT, {
  variables: { id: projectId },
  refetchQueries: [{ query: GET_PROJECTS }],
  onCompleted: () => {
    toast.success("Project deleted successfully");
    navigate("/");
  },
});


  return (
    <div className="flex justify-end mt-0">
      <button
        className="btn btn-error w-full gap-2"
        onClick={deleteProject}
      >
        <FaTrash /> Delete Project
      </button>
    </div>
  );
}
