import { CompilerMemoDemo } from '../components/CompilerMemoDemo';
import { DynamicStatusMessage } from '../components/DynamicStatusMessage';
import { ManualMemoDemo } from '../components/ManualMemoDemo';
import { UserList } from '../components/UserList';

export const HomePage: React.FC = () => (
  <>
    <DynamicStatusMessage status="loading" />
    <DynamicStatusMessage status="success" message="成功しました" />
    <DynamicStatusMessage status="error" message="エラーが発生しました" />
    {/* <UserListManager /> */}
    <UserList />
    <ManualMemoDemo />
    <CompilerMemoDemo />
  </>
);
