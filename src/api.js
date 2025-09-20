import axios from "axios";

const baseurl = import.meta.env.VITE_TMDB_BASEURL
const apikey = import.meta.env.VITE_TMDB_API_KEY

export const getMovie = async () => {
    const Movie = await axios.get(`${baseurl}/movie/popular?page=1*&api_key=${apikey}`)
    return Movie.data.results
}

export const searchMovie = async (q) => {
    const Search = await axios.get(`${baseurl}/search/movie?query=${q}&page=1*&api_key=${apikey}`)
    return Search.data
}   