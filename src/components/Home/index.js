import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import ErrorView from '../ErrorView'
import ProjectCard from '../ProjectCard'
import './index.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const statusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  fail: 'FAIL',
}

const Home = () => {
  const [selectedOption, setSelectedOption] = useState('ALL')
  const [showProjectList, setShowProjectList] = useState([])
  const [fetchStatus, setFetchStatus] = useState(statusConstants.initial)

  const getData = async () => {
    setFetchStatus(statusConstants.loading)
    const url = `https://apis.ccbp.in/ps/projects?category=${selectedOption}`
    const response = await fetch(url)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.projects.map(eachProject => ({
        id: eachProject.id,
        name: eachProject.name,
        imageUrl: eachProject.image_url,
      }))
      setShowProjectList(updatedData)
      setFetchStatus(statusConstants.success)
    } else {
      setFetchStatus(statusConstants.fail)
    }
  }

  useEffect(() => {
    getData()
  }, [selectedOption])

  const handleChange = event => {
    setSelectedOption(event.target.value)
  }

  const renderContent = () => {
    switch (fetchStatus) {
      case statusConstants.loading:
        return (
          <div className="loading-container" data-testid="loader">
            <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
          </div>
        )
      case statusConstants.success:
        return (
          <ul className="projectList">
            {showProjectList.map(eachItem => (
              <ProjectCard projectDetails={eachItem} key={eachItem.id} />
            ))}
          </ul>
        )
      case statusConstants.fail:
        return <ErrorView onRetry={getData} />
      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <div className="header">
        <img
          src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
          alt="website logo"
          className="logo"
        />
      </div>

      <div className="main-body">
        <select
          className="selection-input"
          value={selectedOption}
          onChange={handleChange}
        >
          {categoriesList.map(category => (
            <option key={category.id} value={category.id}>
              {category.displayText}
            </option>
          ))}
        </select>
        {renderContent()}
      </div>
    </div>
  )
}

export default Home
