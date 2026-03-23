import React, {useContext, useEffect, useState} from 'react';
import cl from "./Modal.module.css"
import Search from "../Search/Search";
import list_placeholder from "../../assets/icons/search_placeholder.svg";
import ListsContent from "../ListsContent/ListsContent";
import {citiesDataContext} from "../CitySelect";
import GeoManager from "../../utils/GeoManager";
import CookieManager from "../../utils/CookieManager";
import close from "../../assets/icons/close.svg"

const Modal = ({setVisible}) => {

    const [breadCrumbs, setBreadCrumbs] = useState({
        country: 13,
        federal_district: false,
        region: false,
        city: false,
    });

    const {citiesData,setCitiesData} = useContext(citiesDataContext);

    useEffect(() => {
        CookieManager.setCookie("cityId", citiesData.cityId);
        if (citiesData.geo && citiesData.cityId) {
            let foundCity = GeoManager.findItemById(citiesData.geo, citiesData.cityId)
            setCitiesData({
                ...citiesData, cityName: foundCity ? foundCity.name : "Город не выбран",
            });
            let newBreadCrumbs = GeoManager.getBreadCrumbsById(citiesData.geo, citiesData.cityId)
            if (breadCrumbs.country !== newBreadCrumbs.country ||
                breadCrumbs.federal_district !== newBreadCrumbs.federal_district ||
                breadCrumbs.region !== newBreadCrumbs.region ||
                breadCrumbs.city !== newBreadCrumbs.city) {
                setBreadCrumbs(newBreadCrumbs);
            }
        }
    }, [citiesData.cityId]);

    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className={cl.modalWrapper}
             onClick={() => setVisible(false)}>
            <div onClick={(e) => e.stopPropagation()} className={cl.modalInner}>

                <img src={close} className={cl.closeModal} onClick={() => setVisible(false)}/>

                <div className={cl.modalHeader}>
                    <div className={cl.headerHeading}>Выбор города</div>
                    <Search setValue={setSearchQuery} value={searchQuery} placeholder="Название города"/>
                </div>
                <div className={cl.currentCity}>сейчас, {citiesData.cityName}</div>

                <div className={cl.modalContent}>
                    <ListsContent query={searchQuery}
                                  setQuery={setSearchQuery}
                                  breadCrumbs={breadCrumbs}
                                  setBreadCrumbs={setBreadCrumbs}
                    />
                    {!breadCrumbs.federal_district && !searchQuery &&
                        <img className={cl.listPlaceholder} alt="list placeholder" src={list_placeholder}/>}
                </div>
            </div>
        </div>
    );
};

export default Modal;