export default class GeoManager {
    static getBreadCrumbsById(geo, id, breadCrumbs = []) {
        if (geo) {
            if (!geo.length) geo = geo.children
            for (let child of geo) {
                let newBreadCrumbs = [...breadCrumbs, child.id]
                if (child.id === id) {
                    return {
                        country: newBreadCrumbs[0] ? newBreadCrumbs[0] : false,
                        federal_district: newBreadCrumbs[1] ? newBreadCrumbs[1] : false,
                        region: newBreadCrumbs[2] ? newBreadCrumbs[2] : false,
                        city: newBreadCrumbs[3] ? newBreadCrumbs[3] : false,
                    }
                } else if (child.children && child.children.length) {
                    let res = this.getBreadCrumbsById(child, id, newBreadCrumbs);
                    if (res) return res
                }
            }
        }
        return null;
    }

    static findItemById(geo, id) {
        if (geo) {
            if (!geo.length && geo.children) geo = geo.children
            for (let child of geo) {
                if (child.id === id) {
                    return child;
                } else if (child.children && child.children.length) {
                    let res = this.findItemById(child, id);
                    if (res) return res
                }
            }
        }
        return null;
    }

    static getChildren(geo, id) {
        const parent = this.findItemById(geo, id)
        let children = []
        if (!parent) return []
        if (parent.children && parent.children.length) {
            parent.children.forEach(child => {
                children.push({
                    id: child.id,
                    isEndpoint: !child.children,
                    name: child.name,
                    type: child.type,
                    count: child.count,
                    children: child.children
                })
            })
        }
        return children
    }


    static getFilteredGeo(geo, query) {
        if (!geo) return []
        if (!geo.length) geo = geo.children
        const result = []

        for (let child of geo) {
            let filteredChildren = []
            if (child.children && child.children.length) {
                filteredChildren = this.getFilteredGeo(child.children, query)
            }

            const isCity = !child.children || child.children.length === 0

            const isMatch = isCity &&
                child.name.toLowerCase().includes(query.toLowerCase())
            if (isMatch || filteredChildren.length > 0) {
                result.push({
                    ...child,
                    children: filteredChildren.length ? filteredChildren : child.children
                })
            }
        }
        return result
    }


    static getAllType(geo,type) {
        let result = []
        if (!geo.length) geo = geo.children
        if (!geo) return []
        for (let child of geo) {
            if (child.type === type) {
                result.push(child)
            }
            if (child.children && child.children.length) {
                result.push(...this.getAllType(child.children,type))
            }
        }
        return result
    }

}

// че эта залупа делать то должна
// значит надо чтобы она получала на вход все гео, а по айди выдавала значит
// эндпоинт ли это
// айди
// чилдренов
// нейм и тайп ()