import React, {createContext, useEffect, useState} from 'react';
import InitialButton from "./InitialButton/InitialButton";
import Modal from "./Modal/Modal";
import useFetching from "../hooks/useFetching";
import GeoService from "../API/GeoService";
import Loader from "./Loader/Loader";
import CookieManager from "../utils/CookieManager";
import cl from "./InitialButton/InitialButton.module.css";
import GeoManager from "../utils/GeoManager";

export const citiesDataContext = createContext()

const CitySelect = () => {

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [citiesData, setCitiesData] = useState({
        geo: [],
        cityName: "Город не выбран",
        cityId: CookieManager.getCookie("cityId")
    });

    const [fetchGeo, isGeoLoading, geoError] = useFetching(async () => {
        const response = await GeoService.get()
        let cityId = parseInt(CookieManager.getCookie("cityId"))
        setCitiesData({
            ...citiesData,
            geo: response,
            cityId: cityId,
            cityName: cityId ? GeoManager.findItemById(response,cityId).name : "Город не выбран"
        });
    })

    useEffect(() => {
        fetchGeo()
    }, [])


    return (
        <citiesDataContext.Provider value={{citiesData, setCitiesData}}>
            {isGeoLoading ? <Loader/> : ""}
            <InitialButton onclick={() => setIsModalVisible(true)}/>
            {
                isModalVisible ?
                    <Modal setVisible={setIsModalVisible}/> : ""
            }
        </citiesDataContext.Provider>
    );
};

export default CitySelect;