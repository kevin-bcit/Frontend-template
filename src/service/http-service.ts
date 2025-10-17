import apiClient from './api-client'

class HttpService<T>{
    constructor(public endpoint: string){}

    get = () => {
        const request = apiClient.get<T>(this.endpoint)
        return { request }
    }

    post = (entity: T) => {
        const request = apiClient.post<T>(this.endpoint, entity)
        return { request }
    }
}

const create = (endpoint: string) => new HttpService(endpoint)

export default create

