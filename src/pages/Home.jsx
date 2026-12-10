import {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import {getPopularMovies, getTopRatedMovies, getUpcomingMovies, getTrendingTV, getTrendingPeople} from '../api/tmdb';
import {getBoxOfficeMovies} from '../api/kobis';
import MovieItem from '../components/MovieItem';
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import {Pagination} from 'swiper/modules';
import logo from '../../public/tmdb.svg'
import TVItem from '../components/TVItem';
import PeopleItem from '../components/PeopleItem';
import {Search as SearchIcon} from 'lucide-react';

function Home() {

  const navigate = useNavigate();

  const [boxOffice, setBoxOffice] = useState([]);
  const [popular, setPopular] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upComing, setUpComing] = useState([]);
  //기본값: pupular
  const [activeTab, setActiveTab] = useState('boxOffice');
  const [bannerMovie, setBannerMovie] = useState(null);

  const [trendingTV, setTrendingTV] = useState([]);
  const [trendingPeople, setTrendingPeople] = useState([]);

  //TV 국가별 탭 상태 추가
  const [activeTVTab, setActiveTVTab] = useState('all');

  const filteredTV = trendingTV.filter((tv) => {
    if(activeTVTab === 'all') return true;
    if(activeTVTab === 'ko') return tv.original_language === 'ko';
    if(activeTVTab === 'en') return tv.original_language === 'en';
    if(activeTVTab === 'ja') return tv.original_language === 'ja';
    return false;
  });

  useEffect(() => {
    const fetchAllData = async () => {

      const boxOfficeData = await getBoxOfficeMovies();
      setBoxOffice(boxOfficeData);

      setPopular(await getPopularMovies());
      setNowPlaying(await getTopRatedMovies());
      setUpComing(await getUpcomingMovies());

      setTrendingTV(await getTrendingTV());
      setTrendingPeople(await getTrendingPeople()); 
    };
    fetchAllData();
  }, []);

  const movieData = { boxOffice, popular, nowPlaying, upComing };
  const currentMovies = movieData[activeTab] || [];

  const buttonStyle = (isActive) => ({
    fontWeight: isActive ? '700' : '400',
    border: 'none', cursor: 'pointer', background: 'transparent',
    borderBottom: isActive ? '2px solid #121212' : '2px solid transparent',
    transition: 'all 0.3s', color: '#121212', padding: '0', marginRight: '10px', 
    paddingBottom: '5px'
  });
  
  const tabButtonStyle = (isActive) => ({
    fontWeight: isActive ? '700' : '400',
    border: 'none', cursor: 'pointer', background: 'transparent',
    borderBottom: isActive ? '2px solid #121212' : '2px solid transparent',
    transition: 'all 0.3s', color: '#121212', padding: '0', marginRight: '10px', 
    paddingBottom: '5px'
  });

  return (
    <div>

      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px'}}>
        <img src={logo} alt="로고" style={{width: '140px', padding: '5%', paddingTop: '5%'}} />
        <div onClick={() => navigate('/search')} style={{cursor: 'pointer', display: 'flex', alignItems: 'center'}}><SearchIcon size={20} /></div>
      </div>
      <div style={{marginBottom: '20px', paddingLeft: '5%'}}>
        <button onClick={() => setActiveTab('boxOffice')} style={
          buttonStyle(activeTab === 'boxOffice')}><span>실시간</span></button>
        <button onClick={() => setActiveTab('popular')} style={
          buttonStyle(activeTab === 'popular')}><span>인기 영화</span></button>
        <button onClick={() => setActiveTab('nowPlaying')} style={
          buttonStyle(activeTab === 'nowPlaying')}><span>평점 높은순</span></button>
        <button onClick={() => setActiveTab('upComing')} style={
          buttonStyle(activeTab === 'upComing')}><span>개봉예정작</span></button>
      </div>

      <Swiper
        key={activeTab}
        loop={true}
        spaceBetween={5}
        slidesPerView={2}
        grabCursor={true}
        centeredSlides={true}
        className="movie-list-swiper"
        style={{paddingBottom: '30px'}}
      >
        {currentMovies.slice(0, 10).map((movie, index) => (
          <SwiperSlide key={movie.id}>
            <MovieItem movie={movie} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>
      
      <div style={{width: "95%", paddingLeft: "5%"}}>
        <h2 style={{fontSize: "1.2em"}}>지금 뜨는 tv 시리즈</h2>
      </div>
      <div style={{marginBottom: '15px', paddingLeft: '5%'}}>
        <button onClick={() => setActiveTVTab('all')} style={tabButtonStyle(activeTVTab === 'all')}>전체</button>
        <button onClick={() => setActiveTVTab('ko')} style={tabButtonStyle(activeTVTab === 'ko')}>한국</button>
        <button onClick={() => setActiveTVTab('en')} style={tabButtonStyle(activeTVTab === 'en')}>미국</button>
        <button onClick={() => setActiveTVTab('ja')} style={tabButtonStyle(activeTVTab === 'ja')}>일본</button>
      </div>

      {filteredTV.length > 0 ? (
        <Swiper
          spaceBetween={10}
          slidesPerView={3.2}
          style={{paddingBottom: '30px', width: '90%' }}
        >
        { filteredTV.map((tv, index) => (
          <SwiperSlide key={tv.id}>
            <TVItem tv={tv} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>
      ): (
        <div>
          <p>해당 국가 인기 콘텐츠가 없음.</p>
        </div>
      )}

      <div style={{width: "95%", paddingLeft: "5%"}}>
        <h2 style={{fontSize: "1.2em"}}>인기 인물</h2>
      </div>
      <Swiper
        spaceBetween={10}
        slidesPerView={3}
        style={{paddingBottom: '30px', width: "90%"}}
      >
        {trendingPeople.map((person) => (
        <SwiperSlide key={person.id}>
          <PeopleItem person={person} />
        </SwiperSlide>
      ))}
      </Swiper>
      
      
      
    </div>
  )
}

export default Home;
