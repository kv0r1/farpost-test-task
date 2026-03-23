import React, {useContext, useEffect, useState} from 'react';
import cl from "./ListsContent.module.css"
import CitiesList from "../CitiesList/CitiesList";
import GeoManager from "../../utils/GeoManager";
import {citiesDataContext} from "../CitySelect";
import CookieManager from "../../utils/CookieManager";

const ListsContent = ({query, setQuery, breadCrumbs, setBreadCrumbs}) => {

    useEffect(() => {

    }, [breadCrumbs]);

    const {citiesData, setCitiesData} = useContext(citiesDataContext);
    const select = (item) => {
        if (item.type === "city") {
            setCitiesData({...citiesData, cityId: item.id})
            CookieManager.setCookie("cityId", item.id);
        } else {
            setCitiesData({...citiesData, cityId: null, cityName: "Город не выбран"})
        }
        setQuery("")
        setBreadCrumbs(GeoManager.getBreadCrumbsById(citiesData.geo, item.id))
    }

    const goBack = () => {
        setCitiesData({...citiesData, cityId: null, cityName: "Город не выбран"})
        if (breadCrumbs.city) {
            setBreadCrumbs({
                ...breadCrumbs,
                city: false
            })
        } else if (breadCrumbs.region) {
            setBreadCrumbs({
                ...breadCrumbs,
                region: false,
                city: false
            })
        } else if (breadCrumbs.federal_district) {
            setBreadCrumbs({
                ...breadCrumbs,
                federal_district: false,
                region: false,
                city: false
            })
        }
    }
    const [filteredGeo, setFilteredGeo] = useState([...citiesData.geo]);
    useEffect(() => {
        setFilteredGeo(GeoManager.getFilteredGeo(citiesData.geo, query));

    }, [query])


    return (
        <div className={cl.Lists}>
            {breadCrumbs.country ?
                <CitiesList
                    translate={breadCrumbs.region || query ? -200 : breadCrumbs.federal_district ? -100 : 0}
                    selectedId={breadCrumbs.federal_district} list={
                    GeoManager.getChildren(filteredGeo, breadCrumbs.country)
                } select={select}
                />
                :
                ""
            }
            {breadCrumbs.federal_district || query ?
                <CitiesList
                    back={goBack}
                    translate={breadCrumbs.region || query ? -200 : breadCrumbs.federal_district ? -100 : 0}
                    selectedId={breadCrumbs.region}
                    list=
                        {
                            query ?
                                GeoManager.getAllType(filteredGeo, "region")
                                : GeoManager.getChildren(filteredGeo, breadCrumbs.federal_district)
                        } select={select}
                />
                :
                ""
            }
            {breadCrumbs.region || query ?
                <CitiesList selectedId={breadCrumbs.city}
                            back={goBack}
                            translate={breadCrumbs.region || query ? -200 : breadCrumbs.federal_district ? -100 : 0}
                            list={
                                query ?
                                    GeoManager.getAllType(filteredGeo, "city")
                                    : GeoManager.getChildren(filteredGeo, breadCrumbs.region)
                            } select={select}
                            isCityList={true}
                />
                :
                ""
            }

        </div>
    );
};

export default ListsContent;