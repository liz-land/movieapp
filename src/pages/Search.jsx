import {useState} from 'react';
import {searchMovies} from '../api/tmdb';
import { useNavigate } from 'react-router-dom';
import {Search as SearchIcon} from 'lucide-react';

function SearchPage(){
    const [keyword, setKeyword] = useState('');
    const [results, setResults] = useState([]);
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e.preventDefault();
        if(!keyword.trim()) return;

        const data = await searchMovies(keyword);
        setResults(data.results || []);
    };

    return (
        <div style={{backgrounColor: '#000', color: '#121212', minHeight: '100vh', paddingTop: '5%'}}>
            <form onSubmit={handleSearch} style={{display: 'flex', justifyContent: 'center'}}>
                <div style={{
                    position: 'relative', width: '90%', margin: '0 auto', 
                    border: '1px solid #d9d9d9', borderRadius: '8px', display: 'flex', alignItems: 'center',
                }}>
                    <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)}
                    placeholder="검색어를 입력해주세요."
                    style={{
                        flex: 1, padding: '15px 20px', width: '100%', paddingRight: '70px', 
                        backgroundColor: 'transparent', color: '#454545', fontSize: '0.9em', border: 'none', 
                        outline: 'none'
                    }}
                />
                    <button type="submit" style={{
                        position: 'absolute', right: '2%', border: 'none', cursor: 'pointer',
                    }}><SearchIcon size={20} /></button>
                </div>
            </form>

            {results.length > 0 && (
                <div style={{width: '90%', margin: '0 auto'}}>
                    <h1 style={{fontSize: '1.2em'}}>검색결과<span style={{color: '#fc5555', paddingLeft: '1%'}}>{results.length}</span>건</h1>
                </div>
            )}

            <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px',
                width: '90%', margin: '0 auto',
            }}>
                {results.map((movie) => {

                    const releaseDate = movie.release_date
                        ? movie.release_date.replaceAll('-','.')
                        : '개봉 미정';

                        return (

                    <div key={movie.id} onClick={() => navigate(`/movie/${movie.id}`)}
                    style={{cursor: 'pointer'}}>
                        {movie.poster_path ? (
                            <img src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
                            alt={movie.title} 
                            style={{width: '100%', borderRadius: '10px', aspectRatio: '2/3', objectFit: 'cover',
                                boxShadow: '0 19px 38px rgba(0,0,0,0.30), 0 15px 12px rgba(0,0,0,0.22)', 
                            }}
                            />
                        ) : (
                            <div style={{width: '100%', aspectRatio: '2/3', backgrounColor: '#333', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                이미지 없음
                            </div>
                        )}
                        <p style={{fontSize: '14px', marginTop: '8px',marginBottom: 0, color: '#000', fontWeight: '800'}}>{movie.title}</p>
                        <p style={{margin: 0, fontSize: '0.8em', color: '#707070', paddingTop: '5px'}}>{releaseDate} 개봉</p>
                    </div>
                )})}
            </div>
        </div>
    )
}

export default SearchPage;