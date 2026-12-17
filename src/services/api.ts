import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL
})

api.interceptors.request.use(
    (config)=>{
        const accessToken = localStorage.getItem('access_token');
        if (accessToken && accessToken != null) {
            config.headers.Authorization = 'Bearer ' + accessToken;
        }
        // console.log(config);
        return config
    }, 
    (error)=>{}
)

async function getRefreshToken(refreshToken: string) {
    try {
        const resp = await api.post('/auth/login/refresh', {
            "refresh": refreshToken
        })
        localStorage.setItem('access_token', resp.data.access)
        localStorage.setItem('refresh_token', resp.data.refresh)
        return resp.data.access      
    } catch (error) {
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('access_token');
        return error;
    }
}

api.interceptors.response.use((response)=>response, 
async (error)=>{
    const config = error.config;
    const refreshToken = localStorage.getItem('refresh_token')
    if (error.response.status == 401 && refreshToken) {
        const accessToken = await getRefreshToken(refreshToken);
        api.defaults.headers.common.Authorization = 'Bearer ' + accessToken
        return api(config)
    }
    // console.dir(error);
    return Promise.reject(error)
})

export default api