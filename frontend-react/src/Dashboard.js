import Weather from "./Weather";
import Todo from "./Todo";
import Bookmarks from "./Bookmarks";
import Quote from "./Quote";

export default function Dashboard() {
  <h1 className="dashboard-title">MY DASHBOARD</h1>

  return (
    
    <div className="dashboard-grid">
      <div className="card weather">
      <h3>Weather</h3>
      <Weather />
      </div>

      <div className="card quote">
      <h3>Quote</h3>
      <Quote />
      </div>

      <div className="card todo">
      <h3>To-Do</h3>
      <Todo />
      </div>

      <div className="card bookmarks">
      <h3>Bookmarks</h3>
      <Bookmarks />
      </div>
    </div>

      
   
  );
}



