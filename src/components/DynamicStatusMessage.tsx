type Status = 'loading' | 'success' | 'error';

const STATUS_RENDERERS: Record<Status, (message?: string) => React.ReactNode> = {
  loading: () => <p className="text-gray-500">読み込み中...</p>,
  success: (message) => <p className="text-green-600">{message ?? '完了しました'}</p>,
  error: (message) => <p className="text-red-600">{message ?? 'エラーが発生しました'}</p>,
};

export const DynamicStatusMessage: React.FC<{ status: Status; message?: string }> = ({
  status,
  message,
}) => {
  return <>{STATUS_RENDERERS[status](message)}</>;
};