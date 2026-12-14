const getYesterdayDate = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
};

export const getBoxOfficeMovies = async () => {
    const API_KEY = '6b7c40ad2c1f31ec17bb153ee527d8b3';
    const TMDB_API_KEY = '917b55a73ad998eb2c5003dd4f8e438f';
    const targetDt = getYesterdayDate();

    const url = `https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=${API_KEY}&targetDt=${targetDt}`;

    try{
        const response = await fetch(url);
        const data = await response.json();
        const boxOfficeList = data.boxOfficeResult.dailyBoxOfficeList;

        const moviesWithPoster = await Promise.all(
            boxOfficeList.map(async (movie) => {
                const query = encodeURIComponent(movie.movieNm);
                const tmdbUrl = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${query}&language=ko-KR`;

                try{
                    const tmdbRes = await fetch(tmdbUrl);
                    const tmdbData = await tmdbRes.json();
                    const matchedMovie = tmdbData.results[0];

                    return{
                        ...movie,
                        id: matchedMovie ? matchedMovie.id : null,
                        poster_path: matchedMovie ? matchedMovie.poster_path : null,
                        title: movie.movieNm,
                    };
                } catch (e){
                    console.error(`${movie.movieNm} TMDB 매칭 실패:`, e);
                    return { ...movie, id: null, poster_path: null, title: movie.movieNm};
                }
            })
        );
        return moviesWithPoster;
    } catch(error){
        console.error('박스오피스 데이터 로드 실패:', error);
        return [];
    }
};