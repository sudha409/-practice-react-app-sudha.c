import '../index.css';
function profile(props){
    return(
        <div class='profile'>
            <p>Name{props.data.name}</p>
             <p>Age{props.age}</p>
              <p>Bio{props.bio}</p>
        </div>
    )
}
export default profile;