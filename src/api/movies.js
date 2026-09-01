import axios from "axios";
import { setMovies } from "../slices/movieSlice";

const API_URL = "/.netlify/functions/tmdb";

export const getMovies = () => async (dispatch) => {

    try {

        const { data } = await axios.get(API_URL, {
            params: {
                type: "popular"
            }
        });

        dispatch(setMovies(data.results));

        return data;

    } catch (error) {

        console.error("MOVIES ERROR:", error.response?.data || error.message);

        return error;
    }
};


export const getMoviesOnSearch = (value) => async (dispatch) => {

    try {

        const { data } = await axios.get(API_URL, {
            params: {
                type: "search",
                query: value
            }
        });

        dispatch(setMovies(data.results));

    } catch (error) {

        console.error(
            "SEARCH ERROR:",
            error.response?.data || error.message
        );

        return error;
    }
};