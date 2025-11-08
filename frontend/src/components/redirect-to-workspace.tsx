import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RedirectToWorkspace() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/workspace/1');
  }, [navigate]);

  return <div>Redirecting to workspace...</div>;
}