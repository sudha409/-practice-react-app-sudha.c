
import './App.css';
import  ProfileContainer from './components/Profilecontainer';

function app() {
  
  const profileData = [
    { name: "Alice", age: 28, bio: "Frontend developer from New York" },
    { name: "Bob", age: 32, bio: "Backend engineer who loves Node.js" },
    { name: "Charlie", age: 25, bio: "UI/UX designer and coffee enthusiast" }
];




  return (
    <div>
      <ProfileContainer profiles={profileData}></ ProfileContainer>
    </div>
    
  )
}

export default app;
