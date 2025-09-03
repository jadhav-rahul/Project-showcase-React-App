import './index.css'

const ProjectCard = props => {
  const {projectDetails} = props
  const {name, imageUrl} = projectDetails
  return (
    <li className="list-card">
      <img className="card-img" src={imageUrl} alt={name} />
      <div className="info-div">
        <p className="project-name">{name}</p>
      </div>
    </li>
  )
}

export default ProjectCard
