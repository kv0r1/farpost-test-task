import React from 'react';
import cl from "./Search.module.css"
import search_icon from "../../assets/icons/search.svg"

const Search = ({value, setValue, ...props}) => {
    return (
        <div className={cl.searchWrapper}>
            <img src={search_icon} alt="" className={cl.searchIcon}/>
            <input value={value} onChange={(e) => setValue(e.target.value)} {...props} className={cl.searchInput}
                   type="text"/>
        </div>
    );
};

export default Search;