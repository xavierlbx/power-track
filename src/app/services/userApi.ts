import { api } from "./api"
import axios, { AxiosError } from 'axios';

export const UserApi = () => {

    async function get() {
        try {
            const response = await api.get(`/activities`);
            if (response.status < 210) {
                return response.data;
            }
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    async function getId(id: number) {
        try {
            const response = await api.get(`/activities/${id}`);
            if (response.status < 210) {
                return response.data;
            }
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    async function put(data: any) {
        try {
            const response = await api.put(`/activities/${data.id}`, data);
            if (response.status < 210 ) {
                return true;
            }
        } catch (error) {
            console.error(error);
            return false;
        }
    }

    async function post(data: any) {
        try {
            const response = await api.post(`/activities`, data);
            if (response.status < 210 ) {
                return response.data;
            }
        } catch (error) {
            console.error(error);
            return false;
        }
    }

    async function del(id: number) {
        try {
            const response = await api.delete(`/activities/${id}`);
            if (response.status < 210) {
                return { success: true, message: "Atividade Excluída com sucesso" };
            }
        } catch (error) {
            return { success: false, message: error };
        }
    }

    async function duplicate() {
        try {
            const response = await api.post(`/activities/duplicate`);
            if (response.status < 210) {
                return response.data;
            }
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    return {
        get, getId, put, post, del, duplicate
    };
};
