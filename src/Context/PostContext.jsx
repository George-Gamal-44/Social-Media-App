import axios from "axios";
import { createContext } from "react";


export let PostContext = createContext()



export function PostContextProvider(props) {


    function getPosts() {
        return axios.get("https://route-posts.routemisr.com/posts?limit=50", {
            headers: {
                token: localStorage.getItem("userToken"),

            }
        }).then((res) => {
            return res.data.data.posts;

        }).catch((err) => {
            return err;

        })
    }

    return <PostContext.Provider value={{ getPosts }} >
        {props.children}

    </PostContext.Provider>
}