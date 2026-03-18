const API_KEY = "3fc20c5785749f469215d6036317753d";
const Base_URL = "https://api.themoviedb.org/3";

// API provider https://www.themoviedb.org/settings/api?language=en-CA

export const getPopularMovies = async () => {
    const response = await fetch(`${Base_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
};

export const searchMovies = async (query) => {
    const response = await fetch(`${Base_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data;
};
