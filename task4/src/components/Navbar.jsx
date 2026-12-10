import { NavLink } from "react-router-dom";

function Navbar(){
    return(
        <>
            <div><center><h1>Navbar</h1></center></div>
            <nav><center>
                <NavLink to="/tasks">Tasks</NavLink>
                <br/>
                <NavLink to="/analytics">Analytics</NavLink>
                <br/>
                <NavLink to="/settings">Settings</NavLink>
            </center>
            </nav>
            <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 50px;
          background: #263b80;
          font-family: Arial, sans-serif;
        }

        .logo {
          color: white;
          font-size: 30px;
          margin: 0;
        }
        

        .nav-links {
          display: flex;
          gap: 30px;
        }

        .nav-links a {
          color: white;
          text-decoration: none;
          font-size: 25px;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #ffcc66;
        }

        @media (max-width: 650px) {
          .navbar {
            flex-direction: column;
            gap: 20px;
            padding: 20px;
          }

          .nav-links {
            flex-wrap: wrap;
            justify-content: center;
            gap: 15px;
          }
        }
      `}</style>

    </>
  );
}

export default Navbar;
      