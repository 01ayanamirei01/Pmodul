import React, { useEffect, useState } from 'react';
import SortUsers from './SortUsers';

const sortByName = (users, asc = true) => {
  const sorted = [...users].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  return asc ? sorted : sorted.reverse();
};

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [isAsc, setIsAsc] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await fetch('/users');
      const data = await response.json();
      setUsers(sortByName(data, true));
    };

    fetchUsers();
  }, []);

  const handleSort = () => {
    const nextIsAsc = !isAsc;
    setIsAsc(nextIsAsc);
    setUsers(sortByName(users, nextIsAsc));
  };

  return (
    <div id="container" className="container m-3">
      <table>
        <thead>
          <tr>
            <td>id</td>
            <td>name</td>
            <td>email</td>
            <td>phone</td>
            <td>registration_date</td>
            <td>status</td>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.registration_date}</td>
              <td>{user.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <SortUsers onSort={handleSort} />
    </div>
  );
}
