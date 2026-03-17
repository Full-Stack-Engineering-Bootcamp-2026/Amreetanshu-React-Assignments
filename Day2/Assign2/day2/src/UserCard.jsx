
function UserCard({name='Unknown', bio}) {
    
    return(
        <div className="card">
            <div className="media-content">
                <p className="title is-4">My name is {name}</p>
            </div>
             <div className="content">bio: {bio}</div>
        </div>
       
    );
}

export default UserCard;