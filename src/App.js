import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="sign-in-wrapper">
          <label className="sign-in-h1">Sign In</label>

          <div className="input-wrapper">
            <div className="username-input">
              <label>Username</label>
              <input type="text" className="input" id="username" placeholder="Enter Username"/>
            </div>

            <div className="email-input">
              <label>Email</label>
              <input type="text" className="input" id="email" placeholder="Enter Email"/>
            </div>

            <div className="password-input">
              <label>Password</label>
              <input type="text" className="input" id="password" placeholder="Enter Password"/>
            </div>

            <button className="sign-in-button">Sign In</button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
