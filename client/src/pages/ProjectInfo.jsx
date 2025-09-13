import { Link, useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import Spinner from "../components/Spinner";
import ClientInfo from "./ClientInfo";
import DeleteProjectButton from "../components/DeleteProjectButton";
import EditProjectForm from "../components/EditProjectForm";
import { GET_PROJECT } from "../queries/projectQueries";

export default function ProjectInfo() {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_PROJECT, { variables: { id } });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-6">
        <div role="alert" className="alert alert-error">
          <span>Something went wrong. Please try again.</span>
        </div>
      </div>
    );
  }

  const project = data?.project;

  const statusBadge = (status) => {
    // Normalize and map to DaisyUI variants
    const s = String(status || "").toLowerCase();
    if (s === "new" || s === "not started") return "badge-info";
    if (s === "progress" || s === "in progress") return "badge-warning";
    if (s === "completed" || s === "done") return "badge-success";
    if (s === "blocked") return "badge-error";
    return "badge-neutral";
    // Feel free to extend as needed
  };

  return (
    <div className="mx-auto  p-4 md:p-6 ">
      {/* Top Bar */}
      <div className="mb-4 flex items-center gap-2">
        <Link
          to="/"
          className="btn btn-ghost "
          aria-label="Go back to projects list"
        >
          ← Go Back
        </Link>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full max-w-8xl mx-auto">
        {/* Left: Project Overview */}
        <div className="md:col-span-2">
          <div className="card shadow-xl rounded-2xl border border-base-200">
            <div className="card-body space-y-6">
              {/* Title + Status */}
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h1 className="card-title text-3xl font-bold break-words">
                    {project.name}
                  </h1>
                  <p className="text-base-content/70 mt-1">
                    {project.description || "No description provided."}
                  </p>
                </div>
                <div className="mt-2 md:mt-0">
                  <span
                    className={`badge badge-lg capitalize ${statusBadge(
                      project.status
                    )}`}
                    aria-label={`Project status: ${project.status}`}
                    title={`Status: ${project.status}`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="divider my-0">Details</div>

              {/* Details List (extend as needed) */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <li className="flex flex-col">
                  <span className="text-xs uppercase text-base-content/60">
                    Project ID
                  </span>
                  <code className="text-sm mt-1 break-all">{project.id}</code>
                </li>
                {/* Add more metadata here if available (e.g., start date, owner, etc.) */}
              </ul>

              <div className="divider my-0">Client</div>

              {/* Client Info */}
              <div>
                <ClientInfo client={project.client} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Actions Panel */}
        <aside className="">
          <div className="card shadow-xl rounded-2xl border border-base-200">
            <div className="card-body ">
              <EditProjectForm project={project} />
              <DeleteProjectButton projectId={project.id} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
