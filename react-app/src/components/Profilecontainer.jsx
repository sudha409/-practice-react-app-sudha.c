import ProfileCard from'./ProfileCard';
function profileContainer(props){
    return(
        <div>
        {
            props.profiles.map(profile=> <ProfileCard data={profile}></ProfileCard>)
        }
            </div>
       
    )
}
export default profileContainer;