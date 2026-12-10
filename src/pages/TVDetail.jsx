import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {getTVDetails} from '../api/tmdb';

function TVDetail(){
    const {id} = useParams();
    const [tv, setTv] = useState(null);

    useEffect(() => {
        const fetchTV = async () => {
            const data = await getTVDetails(id);
            setTv(data);
        };
        fetchTV();
    }, [id]);

    if(!tv) return <div style={{color: '#fff', textAlign: "center", marginTop: "100px"}}>로딩중...</div>;

    return(
        <div style={{backgroundColor: "#000", color: "#fff", minHeight: '100vh'}}>
            <div style={{
                position: 'relative', width: '100%', height: '100vw', minHeight: '350px',  
                backgroundImage: `url(https://image.tmdb.org/t/p/original/${tv.backdrop_path})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
                }}>
                <div style={{
                    position: 'absolute', bottom: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, black, transparent 70%)'
                }} />
            </div>
            <div style={{
                position: 'relative', zIndex: '10', marginTop: '-30vw', 
                padding: '0 20px', maxWidth: "1000px", margin: '0 auto'
                }}>
                <div>
                    <h1 style={{fontSize: '22px', fontWeight: '700', margin: '10px 0'}}>{tv.name}</h1>
                    <p style={{fontSize: '12px', color: '#c9c9c9', margin: '0'}}>
                        첫 방열일: {tv.first_air_date} | 
                        시즌: {tv.number_of_seasons}개 |
                        총 에피소드: {tv.number_of_episodes}개 |
                        평점: {tv.vote_average ? tv.vote_average.toFixed(1) : '정보없음'}
                    </p>
                </div>
                    
                <div style={{borderTop: "1px solid #454545", marginTop: "1em"}}>
                    <h2 style={{fontSize: '18px'}}>줄거리</h2>
                    <p style={{ maxWidth: '800px', fontSize: '14px', lineHeight: '1.6' }}>
                        {tv.overview || "등록된 줄거리가 없습니다."}
                    </p>
                </div>
                <div>
                    <h2>출연진</h2>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '15px' }}>
                        {tv.credits?.cast?.slice(0,6).map((person) => (
                            <div>
                                <div>
                                    <img 
                                        src={person.profile_path ? `https://image.tmdb.org/t/p/w200/${person.profile_path}` : '/default-profile.png'}
                                        style={{width: '100%', height: '100%', objectFit: 'cover'}}
                                        alt={person.name}
                                        /> 
                                </div>
                                <p style={{fontSize: '12px', marginTop: '8px', color: '#fff'}}>{person.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TVDetail;