import AsyncStorage from "@react-native-async-storage/async-storage";
import { USER_STORAGE } from "@/storage/storageConfig";

type User = {
    id: number,
    name: string,
    email: string,
    avatar: string,
    gender: number
}

export async function storageUserSave(user: User) {
    await AsyncStorage.setItem(USER_STORAGE, JSON.stringify(user));
}

export async function storageUserGet(): Promise<User | null> {
    const response = await AsyncStorage.getItem(USER_STORAGE);
    return response ? JSON.parse(response) : null;
}

export async function storageUserRemove() {
    await AsyncStorage.removeItem(USER_STORAGE);
}
