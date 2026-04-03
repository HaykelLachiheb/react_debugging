import React from 'react';

function UserInfo({ name, age }) {
  return (
    <div>
      <h2>User Info</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

function Stats({ stats }) {
  if (!stats) return <div>No stats available</div>;
  return (
    <div>
      <h2>Stats</h2>
      <ul>
        <li>Posts: {stats.posts}</li>
        <li>Followers: {stats.followers}</li>
        <li>Following: {stats.following}</li>
      </ul>
    </div>
  );
}

function Notifications({ notifications }) {
  if (!Array.isArray(notifications) || notifications.length === 0) {
    return <div><h2>Notifications</h2><p>No notifications</p></div>;
  }
  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.map((note, idx) => (
          <li key={idx}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

export { UserInfo, Stats, Notifications };