function PeopleItem({person}){

    const defaultImage = '/no-image-icon-23483.png';

    return(
        <div>
            <div style={{width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '10px'}}>
                <img src={
                    person.profile_path 
                    ? `https://image.tmdb.org/t/p/w200/${person.profile_path}`
                    : defaultImage
                }
                style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px'}} />
            </div>
            <p style={{fontSize: '12px', marginTop: '10px'}}>{person.name}</p>
        </div>
    )
}

export default PeopleItem;
