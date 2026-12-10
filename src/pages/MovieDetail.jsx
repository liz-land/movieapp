import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {getMovieDetails, getMovieCredits, getSimilarMovies} from '../api/tmdb';
import MovieItem from '../components/MovieItem';
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import {ClipLoader} from 'react-spinners';

function MovieDetail(){
    const {id} = useParams();
    const [movie, setMovie] = useState(null);
    const [rating, setRating] = useState('정보없음');

    const [cast, setCast] = useState([]);
    const [similarMovies, setSimilarMovies] = useState([]);

    useEffect(() => {
        const fetchData = async() => {
          const detail = await getMovieDetails(id);
          const credits = await getMovieCredits(id);
          const similarData = await getSimilarMovies(id);

          setMovie(detail);
          setCast(credits.cast.slice(0,6));
          setSimilarMovies(similarData);

          const krRelease = detail.release_dates.results.find(item => item.iso_3166_1 === 'KR');
          if(krRelease && krRelease.release_dates[0].certification){
            setRating(krRelease.release_dates[0].certification);
          }
        };
        fetchData();
    }, [id]);

    if (!movie) return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: '100vh',
      backgroundColor: '#000'
    }}>
      <ClipLoader color="#e50914" size={50} loading={true}/>
    </div>
    );
    const trailer = movie.videos?.results.find(
      (v) => v.type === "Trailer" && v.site === "YouTube"
    );
  
    const formatRuntime = (minutes) => {
      if(!minutes) return '정보없음';
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return hours > 0 ? `${hours}시간 ${mins}분` : `${mins}분`;
    };

    const getRatingBadgeStyle = (cert) => {
      const baseStyle = {
        display: 'inline-block',
        padding: '2px 4px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '800',
        color: '#fff',
        textAlign: 'center',
      };

      let bgColor = '#666';

      if(cert.includes('19') || cert.includes('청불') || cert.includes('R')){
        bgColor = '#e50914';
      } else if(cert.includes('15')){
        bgColor = '#ff8800';
      } else if(cert.includes('12')){
        bgColor = '#2ecc71';
      } else if(cert.includes('all') || cert.includes('전체') || cert.includes('G')){
        bgColor = '#3498db'
      } 

      return { ...baseStyle, backgroundColor: bgColor};

    }

    return(
       
      <div style={{
        backgroundColor: "#000", color: "#fff", minHeight: '100vh'
      }}>
        <div style={{
          position: 'relative', width: '100%', height: 'clamp(450px, 70vw, 750px)', 
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <div style={{
            position: 'absolute', bottom: 0, width: '100%', height: '80%', background: 'linear-gradient(to top, black, transparent 70%)'
          }} />
        </div>
        
      {/* 2. 상세 정보 영역 */}
      <div style={{ position: 'relative', zIndex: 10, width: '90%', margin: '0 auto', marginTop: 'clamp(-220px, -22vw, -120px)' }}>
        {/*
        <button onClick={() => navigate(-1)} style={{marginBottom: '20px', cursor: 'pointer'}}>뒤로 가기</button>
         */}
        <div>
          <h1 style={{margin: 0, fontSize: '1em', fontWeight: '300', letterSpacing: '0.2em'}}>MOVIE</h1>
          <span style={{fontSize: '30px', fontWeight: '700', margin: '10px 0', fontFamily: "'Noto Serif KR', serif"}}>
            {movie.title}
          </span>
          <p style={{fontSize: '12px', color: '#c9c9c9', margin: '0', paddingTop: '2.5%'}}>
          {movie.release_date} 개봉 | 
          &nbsp;{formatRuntime(movie.runtime)} | 
          &nbsp;
          {movie.genres && movie.genres.map(genre => genre.name).join(',')} | 
          &nbsp; <span style={getRatingBadgeStyle(rating)}>
            {rating === '정보없음' || rating === '등급미정' ? 'All' : `${rating}`}
          </span> 
          {/*&nbsp;{rating === '등급 미정' ? rating : `${rating}세 이상 관람가`}*/}
          </p>
        </div>
        
        <div style={{borderTop: "1px solid #454545", marginTop: "1em"}}>
          <h2 style={{fontSize: '18px'}}></h2>
          <p style={{ maxWidth: '800px', fontSize: '14px', lineHeight: '1.6', color: '#c9c9c9' }}>{movie.overview}</p>
        </div>
      </div>

      <div style={{position: 'relative', width: "90%", borderTop: "1px solid #454545", margin: '0 auto'}}>
        {trailer && (
          <div style={{marginBottom: "30px"}}>
            <h2 style={{margin: 0, fontSize: '1em', fontWeight: '300', letterSpacing: '0.2em', marginTop: '20px'}}>TRAILER</h2>
            <div style={{width: "100%", aspectRatio: "16/9"}}>
              <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${trailer.key}`}
              frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen />
            </div>
          </div>
        )}
      </div>

      <div style={{position: 'relative', width: "95%", borderTop: "1px solid #454545", marginLeft: '5%'}}>
        <h2 style={{margin: '20px 0', fontSize: '1em', fontWeight: '300', letterSpacing: '0.2em'}}>CAST</h2>
        {cast.length > 0 ? (
          <Swiper spaceBetween={10} slidesPerView={2.5} style={{paddingBottom: '20px'}}>
            {cast.map(actor => (
              <SwiperSlide key={actor.id}>
                <div style={{
                  width: '100%', aspectRatio: '2/3', backgroundImage: `url(https://image.tmdb.org/t/p/w200/${actor.profile_path})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '16px',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}>
                  <div style={{
                    position: 'absolute', bottom: '0', width: '100%', height: '30%', 
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                  }} />
                  <div style={{position: 'relative', zIndex: 2, padding: '10%'}}>
                    <p style={{
                    fontSize: '10px', fontWeight: '700', color: "#fff", margin: 0,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '5.5% 0'}}>{actor.original_name}</p>
                    <p style={{
                    fontSize: '13px', fontWeight: '700', color: "#fff", margin: 0,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{actor.name}</p>
                  </div>  
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) :  (
          <p>출연진 정보가 없습니다.</p>
        )}
      </div>

      <div style={{position: 'relative', width: '95%', marginLeft: '5%'}}>
          <h2 style={{margin: '20px 0', fontSize: '1em', fontWeight: '300', letterSpacing: '0.2em'}}>이 영화와 비슷한 작품</h2>
          {similarMovies.length > 0 ? (
            <Swiper spaceBetween={10} slidesPerView={3.5} style={{paddingBottom: '20px'}}>
              {similarMovies.map((movie, index) => (
                <SwiperSlide key={movie.id}>
                  <MovieItem movie={movie} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>  
          ) : (
            <p style={{color: '#888', fontSize: '14px'}}>비슷한 추천 작품이 없습니다.</p>
          )}
      </div>

    </div>
    );
}

export default MovieDetail;