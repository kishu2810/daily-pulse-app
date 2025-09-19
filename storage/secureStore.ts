import * as SecureStore from 'expo-secure-store';

//token key
const USER_KEY = "user_session"

//save user data
export const saveUser = async (user: any) => {
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
}
//get user data
export const getUser = async () => {
    const data = await SecureStore.getItemAsync(USER_KEY);
    return data ? JSON.parse(data) : null;
}
//clear user data
export const clearUser = async () => {
    await SecureStore.deleteItemAsync(USER_KEY);
}

