import React from "react";
import  styles from "../styles/ProjectCard.module.css";


const ProjectCard = ({ project }) =>(
    <div className={styles.card}>
        <h3 className={styles.title}>{project.title}</h3>
        <p>{project.description}</p>
        <small className={styles.category}>{project.category}</small>
    </div>
)

export default ProjectCard