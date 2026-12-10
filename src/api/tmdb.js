import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const getPopularMovies = async () => {
    const response = await axios.get(`${BASE_URL}/movie/popular`, {
        params: {api_key: API_KEY, language: 'ko-KR'}
    });
    return response.data.results;
};

export const getTopRatedMovies = async () => {
    const response = await axios.get(`${BASE_URL}/movie/top_rated`, {
        params: {api_key: API_KEY, language: 'ko-KR'}
    });
    return response.data.results;
}

export const getUpcomingMovies = async () => {
    const response = await axios.get(`${BASE_URL}/movie/upcoming`, {
        params: {api_key: API_KEY, language: 'ko-KR'}
    });
    return response.data.results;
}

export const getMovieDetails = async (movieId) => {
    const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
        params: {
            api_key: API_KEY, 
            language: 'ko-KR',
            append_to_response: 'release_dates,videos'
        }
    });
    return response.data;
}

export const getMovieCredits = async (movieId) => {
    const response = await axios.get(`${BASE_URL}/movie/${movieId}/credits`, {
        params: {api_key: API_KEY, language: 'ko-KR'}
    });
    return response.data;
};

export const getMovieReviews = async(movieId) => {
    const response = await axios.get(`${BASE_URL}/movie/${movieId}/reviews`, {
        params: {api_key: API_KEY}
    });
    return response.data;
}

export const getTrendingTV = async() => {
    const response = await axios.get(`${BASE_URL}/trending/tv/week`,{
        params: {api_key: API_KEY, language: 'ko-KR'}
    });
    return response.data.results;
}

export const getTrendingPeople = async() => {
    const response = await axios.get(`${BASE_URL}/trending/person/week`,{
        params: {api_key: API_KEY, language: 'ko-KR'}
    });
    return response.data.results;
}

export const getKoreanTV = async() => {
    const response = await axios.get(`${BASE_URL}/discover/tv`, {
        params: {
            api_key: API_KEY, language: 'ko-KR', with_original_language: 'ko',
            sort_by: 'popularity.desc'
        }
    });
    return response.data.results;
}

export const getTVDetails = async(id) => {
    const response = await axios.get(`${BASE_URL}/tv/${id}`, {
        params: {api_key: API_KEY, language: 'ko-KR', append_to_response: 'videos,credits,reviews'}
    });
    return response.data;
}

export const searchMovies = async (query) => {
    const response = await fetch (
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=ko-KR&query=${encodeURIComponent(query)}`
    );
    const data = await response.json();
    return data;
}

export const getSimilarMovies = async (movieId) => {
    try{
        const response = await fetch(`${BASE_URL}/movie/${movieId}/recommendations?api_key=${API_KEY}&language=ko-KR&page=1`);
        const data = await response.json();
        return data.results || [];
    } catch(error){
        console.error('비슷한 영화 데이터 로드 실패: ', error);
        return [];
    }
};