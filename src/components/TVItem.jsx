import {useNavigate} from 'react-router-dom';

function TVItem({tv, index}){
    const navigate = useNavigate();

    return (
        <div onClick={() => navigate(`/tv/${tv.id}`)} style={{cursor: 'pointer'}}>
            <div style={{position: "relative"}}>
                <img src={`http://image.tmdb.org/t/p/w500/${tv.poster_path}`}
            style={{width: '100%', borderRadius: '10px'}} />
                <span style={{
                position: 'absolute', left: '10%', bottom: '5%', color: '#fff', fontSize: '1.5rem',
                textShadow: '7px 5px 13px rgba(0,0,0, 4)'
            }}>{index + 1}</span>
            </div>
            <h3 style={{fontSize: '14px', marginTop: '10px'}}>{tv.name}</h3>
        </div>
    );
}

export default TVItem;