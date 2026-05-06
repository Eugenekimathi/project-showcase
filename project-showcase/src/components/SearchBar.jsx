import React from "react";
import styles from "../styles/SearchBar.module.css";

const SearchBar = ({searchTerm, setSearchTerm}) => (
    <div className={styles.wrapper}>
    <input
    className={styles.input}
    type="text"
    placeholder="search projects"
    value={searchTerm}
    onChange={(e)=> setSearchTerm(e.target.value)}
    />
    </div>
)

export default SearchBar