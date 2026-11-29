import { useState } from 'react';

const USERS = ['sato', 'suzuki', 'takahashi'];

const log = (name: string) => console.log(`render: ${name}`);

type ListProps = {
  users: string[];
  onSelect: (user: string) => void;
  onRender: (name: string) => void;
};

// memo で包まない
const List = ({ users, onSelect, onRender }: ListProps) => {
  onRender('list');
  return (
    <ul>
      {users.map((user) => (
        <li key={user}>
          <button type="button" onClick={() => onSelect(user)}>{user}</button>
        </li>
      ))}
    </ul>
  );
};

export const CompilerMemoDemo: React.FC<{ onRender?: (name: string) => void }> = ({
  onRender = log,
}) => {
  // React Compiler が値・関数・JSX を自動でメモ化する
  'use memo';

  const [count, setCount] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [selected, setSelected] = useState('');

  const filtered = USERS.filter((user) => user.includes(keyword));
  const handleSelect = (user: string) => setSelected(user);

  return (
    <section>
      <h2>React Compiler</h2>
      <button type="button" onClick={() => setCount(count + 1)}>count: {count}</button>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="絞り込み" />
      <p>選択中: {selected}</p>
      <List users={filtered} onSelect={handleSelect} onRender={onRender} />
    </section>
  );
};
