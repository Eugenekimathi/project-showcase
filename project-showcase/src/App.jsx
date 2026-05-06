import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import Footer from './components/Footer'


function App(){
  const[projects, setProjects] = useState([])
  const[searchTerm, setSearchTerm] = useState ("")

  const addProject = (newProject) => {
    setProjects([...projects, {id:Date.now(), ...newProject}])
  }
  const filteredProjects= projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
)

return(
  <div>
    <Header />
    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
    <ProjectForm addProject={addProject}/>
    <ProjectList projects={filteredProjects}/>
    <Footer />
  </div>
)

}

export default App
