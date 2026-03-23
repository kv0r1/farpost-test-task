import {geo} from "./geo.js"

export default class GeoService {
    static async get() {
        return new Promise(resolve => {
            setTimeout(() => resolve(geo), 700)
        })

    }
}