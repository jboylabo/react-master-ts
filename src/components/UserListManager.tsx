import React, { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

// ダミーデータ（[{ ... }] の形式）
const INITIAL_USER_LIST: User[] = [
  { id: 1, name: '佐藤 花子', email: 'hanako@example.com' },
  { id: 2, name: '鈴木 一郎', email: 'ichiro@example.com' },
  { id: 3, name: '高橋 美咲', email: 'misaki@example.com' },
];

export const UserListManager: React.FC = () => {
  const [userList, setUserList] = useState<User[]>(INITIAL_USER_LIST);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // 入力フォームからユーザーを追加
  const handleAdd = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newUser: User = {
      id: Date.now(), // 一意のIDを生成
      name: name.trim(),
      email: email.trim(),
    };

    setUserList((prev) => [...prev, newUser]);
    setName('');
    setEmail('');
  };

  // 指定したidのユーザーを削除
  const handleDelete = (id: number) => {
    setUserList((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <div>
      <form onSubmit={handleAdd}>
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

      <ul>
        {userList.map((user) => (
          // リストレンダリングには一意な id を key に指定
          <li key={user.id}>
            <span>
              {user.name}（{user.email}）
            </span>
            <button type="button" onClick={() => handleDelete(user.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};