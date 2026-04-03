
import './App.css';
import { useState } from 'react';
import { UserInfo, Stats, Notifications } from './DashboardComponents';


function App() {
  // Intentional bug: notifications state is not initialized as an array
  const [user, setUser] = useState({ name: 'Alice', age: 30 });
  const [stats, setStats] = useState({ posts: 10, followers: 200, following: 180 });
  const [notifications, setNotifications] = useState([]); // fixed: initialize as []

  // Intentional bug: update age incorrectly
  const handleBirthday = () => {
    setUser({ ...user, age: user.age + 1 }); // fixed: increment age
  };

  return (
    <div className="App">
      <h1>Dashboard</h1>
      <UserInfo name={user.name} age={user.age} /> {/* fixed: pass age prop */}
      <Stats stats={stats} />
      <Notifications notifications={notifications} />
      <button onClick={handleBirthday}>Celebrate Birthday</button>
    </div>
  );
}

export default App;
