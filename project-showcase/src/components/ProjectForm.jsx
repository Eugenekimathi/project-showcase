import React, {useState} from "react";
import styles from "../styles/ProjectForm.module.css";

const ProjectForm = ({ addProject }) => {
    const[title,setTitle] = useState("")
    const [description,setDescription]= useState("")
    const [category,setCategory]= useState("")

const handleSubmit = (e) => {
    e.preventDefault()
    if(!title)return
    addProject({title,description,category})
    setTitle("")
    setDescription("")
    setCategory("")
}

return (
<form className={styles.form} onSubmit={handleSubmit}>
<input 
className={styles.input}
type="text" 
placeholder="Project Title"
value={title}
onChange={(e) => setTitle(e.target.value)}
/>
<input 
className={styles.input}
type="text" 
placeholder="Description"
value={description}
onChange={(e) => setDescription(e.target.value)}
/>
<input 
className={styles.input}
type="text" 
placeholder="Category"
value={category}
onChange={(e) => setCategory(e.target.value)}
/>
<button type="submit">Add Project</button>
</form>
)
}

export default ProjectForm