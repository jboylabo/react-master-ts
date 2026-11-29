import { memo, useCallback, useMemo, useState } from 'react';

const USERS = ['sato', 'suzuki', 'takahashi'];

// 関数の参照が毎回変わらないよう、コンポーネントの外で定義する
const log = (name: string) => console.log(`render: ${name}`);

type ListProps = {
  users: string[];
  onSelect: (user: string) => void;
  onRender: (name: string) => void;
};

// memo: props が前回と同じなら再レンダーしない
const List = memo(({ users, onSelect, onRender }: ListProps) => {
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
});

export const ManualMemoDemo: React.FC<{ onRender?: (name: string) => void }> = ({
  onRender = log,
}) => {
  const [count, setCount] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [selected, setSelected] = useState('');

  // useMemo: keyword が変わったときだけ絞り込み直す
  const filtered = useMemo(() => {
    onRender('filter');
    return USERS.filter((user) => user.includes(keyword));
  }, [keyword, onRender]);

  // useCallback: 関数の参照を固定して、List の memo が効くようにする
  const handleSelect = useCallback((user: string) => setSelected(user), []);

  return (
    <section>
      <h2>memo / useMemo / useCallback</h2>
      <button type="button" onClick={() => setCount(count + 1)}>count: {count}</button>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="絞り込み" />
      <p>選択中: {selected}</p>
      <List users={filtered} onSelect={handleSelect} onRender={onRender} />
    </section>
  );
};
