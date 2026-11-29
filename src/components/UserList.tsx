import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleAdd = () => {
    const newUser: User = {
      id: Date.now(),
      name,
      email,
    };
    setUsers([...users, newUser]);
    setName('');
    setEmail('');
  };

  const handleDelete = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div>
      <form onSubmit={(e) => {
        e.preventDefault();
        handleAdd();
      }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="名前"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="メールアドレス"
        />
        <button type="submit">追加</button>
      </form>
      <h2>ユーザー一覧</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button onClick={() => handleDelete(user.id)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
};