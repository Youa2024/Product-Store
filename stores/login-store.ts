import { defineStore } from 'pinia';
export const useLoginStore = defineStore('loginStore', {
    state() {
        return {
            user: null,
            token: null,
            loading: false,
            pw: null,
        };
    },
    actions: {
        callApi() {
            const { mainApi } = useApi()
            return mainApi
        },
        login() {
            var body = {
                userLogin: this.user,
                passWord: this.pw
            }
            return this.callApi().post('getCustomerByUserAndPass', body);
        },
        setUser(userData: any) {
            this.user = userData;
        },
        // setToken(tokenData: string) {
        //     this.token = tokenData;
        // },
        clearLogin() {
            this.user = null;
            this.token = null;
        },
    },
});