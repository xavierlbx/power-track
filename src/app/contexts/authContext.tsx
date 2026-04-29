import { createContext, ReactNode, useState, useEffect } from "react";
import { api } from "@/services/api"
import { storageAuthTokenGet, storageAuthTokenRemove, storageAuthTokenSave } from "@/storage/storageAuthToken";
import { storageUserGet, storageUserSave, storageUserRemove } from "@/storage/storageUser"
import { router } from "expo-router";


type User = {
    id: number,
    name: string,
    email: string,
    avatar: string,
    gender: number
}

export type AuthContextDataProps = {
    user: User;
    signIn: (email: string, password: string) => Promise<void>
    updateUserProfile: (setUpdate: User) => Promise<void>;
    isLoadingUserStorageData: boolean;
    signOut: () => Promise<void>;
}

type AuthContextProviderProps = {
    children: ReactNode;
}

export const AuthContext = createContext<AuthContextDataProps>({} as AuthContextDataProps)

export function AuthContextProvider({children}: AuthContextProviderProps){
    const [user, setUser] = useState<User>({} as User)
    const [isLoadingUserStorageData, setisLoadingUserStorageData] = useState(true)

    async function userAndTokenUpdate(userData: User, token: string){
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        setUser(userData)
    }
    
    async function storageUserAndTokenSave(userData: User, token: string, refresh_token: string){
        try{
            setisLoadingUserStorageData(true)

            await storageUserSave(userData)
            await storageAuthTokenSave({token, refresh_token})
            await userAndTokenUpdate(userData, token)

        }catch(error){
            throw error
        }finally{
            setisLoadingUserStorageData(false)
        }
    }

    async function signIn(email: string, password: string) {
        try {
            setisLoadingUserStorageData(true)

            const { data } = await api.post("/login?useCookies=false&useSessionCookies=false", { email, password });
    
            if (data.accessToken && data.refreshToken) {    
                const userData = await fetchUserData(data.accessToken)

                const userToSave: User = {
                    id: userData.id,
                    name: userData.name,
                    email: userData.email,
                    avatar: userData.avatar,
                    gender: userData.gender
                };

                await storageUserAndTokenSave(userToSave, data.accessToken, data.refreshToken)

            } else {
                throw new Error("Login failed");
            }
        } catch (error) {
            throw error;
        }finally{
            setisLoadingUserStorageData(false)
        }
    }

    async function fetchUserData(token: string): Promise<User> {
        const response = await api.get('/User', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    }    

    async function signOut(){
        try{
            setisLoadingUserStorageData(true)
            setUser({} as User)

            await storageUserRemove()
            await storageAuthTokenRemove()
        }catch(error){
            throw error
        }finally{
            setisLoadingUserStorageData(false)
        }
    }

    async function updateUserProfile(userUpdated: User){
        try{
            setUser(userUpdated)
            await storageUserSave(userUpdated)
        }
        catch(error){
            throw error
        }
    }

    async function loadUserData(){
        try{
            setisLoadingUserStorageData(true)

            const userLogged = await storageUserGet()
            const { token } = await storageAuthTokenGet()

            if(token && userLogged)
                userAndTokenUpdate(userLogged, token)
            else
                router.push('/')
        }
        catch(error){
            console.log(error)
            throw error
        }
        finally{
            setisLoadingUserStorageData(false)
        }
    }

    useEffect(() =>{
        loadUserData()
    }, [user])

    useEffect(() => {
        const subscribe = api.registerInterceptTokenManager(signOut)

        return () => {
            subscribe()
        }
    }, [signOut])

    return(
        <AuthContext.Provider value={{user, signIn, isLoadingUserStorageData, signOut, updateUserProfile}}>
            {children}
        </AuthContext.Provider>
    )
}