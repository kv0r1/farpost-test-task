import React, {useContext, useEffect, useState} from 'react';
import cl from "./InitialButton.module.css"
import {citiesDataContext} from "../CitySelect";
import GeoManager from "../../utils/GeoManager";
import CookieManager from "../../utils/CookieManager";

const InitialButton = ({onclick}) => {
    const {citiesData} = useContext(citiesDataContext);


    return (
        <div className={cl.wrapper}>
            <div className={cl.button} onClick={onclick}>Выбрать город</div>
            {citiesData.cityName}
        </div>
    );
};

export default InitialButton;