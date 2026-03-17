
import 'bulma/css/bulma.css';
import UserCard from "./UserCard";

function App() {

    const user={
        name:'Ansh',
        bio:'Biker'
    }

    return(

        
        <div>
            <div> These are all the users</div>
            <div><UserCard name = "Amreet" bio="FullStack dev"/></div>
            <div><UserCard name = "Amitesh" bio="Petroleum Engineer"/></div>
            <div><UserCard name = "Khush" bio="FashionDesigner"/></div>
            <div><UserCard  bio="CI/CD"/></div>
            <div><UserCard  name={user.name} bio={user.bio} /></div>


        </div>
        
    );
    
}

export default App;