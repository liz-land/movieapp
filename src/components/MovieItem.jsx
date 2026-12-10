import {useNavigate} from 'react-router-dom';

function MovieItem({movie, index}){
    const navigate = useNavigate();
    return (
        <div onClick={() => navigate(`/movie/${movie.id}`)} style={{cursor: 'pointer', width: '100%', flex: '0 0 auto'}}>
            <div style={{position: 'relative'}}>
                <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} style={{ 
                    width: '100%', aspectRatio: '2/3', objectFit: 'cover', borderRadius: '8px',
                    boxShadow: '0 19px 38px rgba(0,0,0,0.30), 0 15px 12px rgba(0,0,0,0.22)',     
                }} />
                <span style={{
                    position: 'absolute', left: '10%', bottom: '4%', color: '#fff', fontSize: '3.5rem',
                    textShadow: '7px 5px 13px rgba(0,0,0, 4)'
                }}>{index + 1}</span>
            </div>
            <h3 style={{ fontSize: '16px', textAlign: 'center' }}>{movie.title}</h3>
            <h4 style={{textAlign: "center", margin: "0 0"}}>
                <p style={{
                    fontSize: "0.8em", display: "inline-block",
                    border: "1px solid #d9d9d9", padding: "9px 24px",
                    borderRadius: '15px', margin: "0 0", 
                    background: "#fff", fontWeight: "600"
                }}>상세보기</p>
            </h4>
        </div>
    );
}

export default MovieItem;