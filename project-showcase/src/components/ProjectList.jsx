import React from "react";
import ProjectCard from "./ProjectCard";
import styles from "../styles/ProjectList.module.css";

const ProjectList = ({ projects }) => (
    <div className={styles.section}>
        <h2 className={styles.heading}>Projects</h2>
        {projects.length === 0 ? (
            <p className={styles.empty}>No projects found</p>
        ) : (
    <div className={styles.container}>
           {projects.map((project) => (
                <ProjectCard key={project.id} project={project}/>
            ))}
    </div> 
        )}
    </div>
)

export default ProjectList