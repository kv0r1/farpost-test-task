import React from 'react';
import cl from "./CitiesList.module.css"
import ListItem from "../ListItem/ListItem";
import arrow from "../../assets/icons/back.svg";

const CitiesList = ({selectedId, back, list, select, isCityList = false, translate = 0}) => {
    let last_letter = ""
    return (
        <div className={cl.list} style={{"transform": `translateX(${window.innerWidth < 960 ? translate : 0}%)`}}>
            {back &&
                <div className={cl.backButton} onClick={back}>
                    <img src={arrow} alt="back"/>
                    {isCityList && selectedId ? "Отмена" : "Назад"}
                </div>
            }
            {
                list && list.length ?

                    !isCityList
                        ?
                        list.map((item, i) =>
                            <ListItem select={select} selected={item.id === selectedId} key={item.id}
                                      item={item}/>
                        )
                        :
                        <div>
                            {
                                [...[...list].sort((a, b) => b.count - a.count)
                                    .slice(0, 3)]
                                    .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
                                    .map(item =>
                                        <ListItem select={select} selected={item.id === selectedId} key={item.id}
                                                  item={item}/>
                                    )
                            }
                            <div className={cl.divider}></div>
                            {list && [...list].sort((a, b) => b.name - a.name).map(item => {
                                    let writeLetter = last_letter !== item.name[0]
                                    if (writeLetter) {
                                        last_letter = item.name[0]
                                    }
                                    return (
                                        isCityList ?
                                            <ListItem writeLetter={writeLetter} select={select}
                                                      selected={item.id === selectedId}
                                                      key={item.id} item={item}/>
                                            :
                                            <ListItem select={select} selected={item.id === selectedId} key={item.id}
                                                      item={item}/>
                                    )
                                }
                            )}
                        </div>

                    :
                    ""
            }

        </div>
    );
};

export default CitiesList;