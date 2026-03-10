import Welcome from "./Welcome";
import Login from "./Login";

function MainPage() {

  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <Welcome /> : <Login />}
    </div>
  );
}

export default MainPage;