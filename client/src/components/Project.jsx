import { useQuery} from '@apollo/client/react'
import { GET_PROJECTS } from '../queries/projectQueries'
import { Link } from 'react-router-dom'

const Project = () => {
    const {loading,error,data} = useQuery(GET_PROJECTS)

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error : {error.message}</p>
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
  {data.projects.map((project) => (
    <div key={project.id} className="card bg-gray-200 shadow-md flex flex-col">
      <div className="card-body">
        <div className="flex items-center justify-between">
      <h2 className="card-title capitalize">{project.name}</h2>
      <Link to={`/project/${project.id}`} className="btn btn-sm btn-primary">View</Link>
    </div>
     <p className='text-sm'>Status:<span className='font-semibold'>{project.status}</span></p>
      </div>
    </div>
  ))}
</div>

  )
}

export default Project
