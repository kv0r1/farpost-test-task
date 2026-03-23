import React from 'react';
import cl from "./ListItem.module.css"
import arrow from "../../assets/icons/arrow.svg"

const ListItem = ({select, item, writeLetter = false, selected = false}) => {
    return (
        <div onClick={() => select(item)} className={`${cl.item} ${selected ? cl.itemSelected : ""}`}>
            {item.type === "city" ?
                <div className={cl.letter}>
                    {writeLetter ? item.name[0] : ""}
                </div> : ""
            }
            <div className={cl.itemInfo}>
                <div className={[cl.itemHeading, item.count >= 30000 ? cl.popular : ""].join(" ")}>{item.name}</div>
                <div className={cl.itemRegion}>Приморский край</div>
            </div>
            {!item.isEndpoint
                ?
                <div className={cl.arrow}>
                    <img src={arrow} alt=""/>
                </div>
                : ""
            }
        </div>
    );
};

export default ListItem;