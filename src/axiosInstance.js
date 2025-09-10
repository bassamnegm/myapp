import axios from "axios";
export const apiAxios = axios.create();
apiAxios.interceptors.request.use((config) => {
    // here can write any logic in your request before req go to connect with back
    console.log("hi from req interceptor");
    config.headers['Authorization'] = localStorage.getItem('token');
    return config
})

apiAxios.interceptors.response
    .use((config) => {
        if (config.data.token) {
            localStorage.setItem("token", token);
        }
        console.log("here can wirte any logic to handle response before go to his compnent")
        return config;
    })