import { useEffect, useState } from "react"
import { getMovie, searchMovie } from "./api"

const App = () => {
  const [Movie, setMovie] = useState([])

  useEffect(() => {
    getMovie().then((result) => {
      setMovie(result)
    })
  }, [])

  const Search = async (q) => {
    if (q.length > 3) {
      const query = await searchMovie(q)
      setMovie(query.results)
    }
  }

  const ListCard = () => {
    return Movie.map((movies, index) => {
      return (
        <div
          key={index}
          className="bg-gray-900 rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition duration-300"
        >
          <img
            className="w-full h-64 object-cover"
            src={`${import.meta.env.VITE_TMDB_IMAGES}/${movies.poster_path}`}
            alt={movies.title}
          />
          <div className="p-4 text-white">
            <h2 className="text-lg font-semibold truncate">{movies.title}</h2>
            <p className="text-sm text-gray-400">Release: {movies.release_date}</p>
            <p className="text-yellow-400 font-bold">⭐ {movies.vote_average}</p>
          </div>
        </div>
      );
    });
  };
  return (
    <>
      <div className="p-6 bg-gray-800 min-h-screen">
        <input
          className="outline-0 border border-gray-500 rounded-3xl block mx-auto text-black px-4 py-2 mt-3 w-80"
          placeholder="Search movie..."
          type="text"
          onChange={({ target }) => Search(target.value)}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6">
          {ListCard()}
        </div>
      </div>
    </>
  )
}

export default App
