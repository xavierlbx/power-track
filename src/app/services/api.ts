import axios, { AxiosError, AxiosInstance } from 'axios'
import { storageAuthTokenGet, storageAuthTokenSave } from "@/storage/storageAuthToken"

type signOut = () => void;

type PromiseType = {
    onSucess: (token: string) => void,
    onFailure: (error: AxiosError) => void
}

type APIInstanceProps = AxiosInstance &{
    registerInterceptTokenManager: (signOut: signOut) => () => void;
}

export const api = axios.create({
    baseURL: "https://powertrack.criadoresdesoftware.com.br:5076/api"
}) as APIInstanceProps;

let failedQueue: Array<PromiseType> = []

let isRefreshing = false;

api.registerInterceptTokenManager = signOut =>{
    const interceptTokenManager = api.interceptors.response.use(response => response, async (requestError) => {
        if(requestError?.response?.status === 401){
                const { refresh_token } = await storageAuthTokenGet();

                if(!refresh_token){
                    signOut();
                    return Promise.reject(requestError);
                }

                const originalRequestConfig = requestError.config

                if(isRefreshing){
                    return new Promise((resolve, reject) => {
                        failedQueue.push({
                            onSucess: (token: string) => {
                                originalRequestConfig.headers = { 'Authorization': `Bearer ${token}`}
                                resolve(api(originalRequestConfig))
                            },
                            onFailure: (error: AxiosError) => {
                                reject(error)
                            }
                        })
                    })
                }

                isRefreshing = true;

                return new Promise(async (resolve, reject) =>{
                    try{
                        const { data } = await api.post('/refresh', {refreshToken: refresh_token})
                        await storageAuthTokenSave({ token: data.accessToken, refresh_token: data.refreshToken})

                        if(originalRequestConfig.data){
                            originalRequestConfig.data = JSON.parse(originalRequestConfig.data)
                        }

                        originalRequestConfig.headers = {'Authorization': `Bearer ${data.accessToken}`}
                        api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`

                        failedQueue.forEach(request => {
                            request.onSucess(data.accessToken)
                        })

                        console.log("Token atualizado")

                        resolve(api(originalRequestConfig))
                    }
                    catch(error: any){
                        failedQueue.forEach(request => {
                            request.onFailure(error)
                        })

                        signOut();
                        reject(error);
                    }
                    finally{
                        isRefreshing = false;
                        failedQueue = [];
                    }
                })
        }

        if (requestError.response && requestError.response.data) {
            return Promise.reject(requestError.response.data.message);
        } else {
            return Promise.reject("Erro desconhecido");
        }
    })

    return () => {
        api.interceptors.response.eject(interceptTokenManager)
    }
}

