import { defineStore } from "pinia";
export const useBranchStore = defineStore("branch", {
    state() {
        return {
            branches: [],
            loading: false,
            search: null,
        };
    },
    actions: {
        callapi() {
            const { mainApi } = useApi();
            return mainApi;
        },
        async getBranches() {
            const res = await this.callapi().get("getAllBranch");
            if (res.data.status == "00") {
                this.branches = res.data.dataRes;
            } else {
                CallSwal({ icon: "error", title: "Error", text: res.data.message });
            }
        }
    },
});