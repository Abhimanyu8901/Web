import React, { useState, useEffect } from 'react';
import { CreatorView } from './views/CreatorView';
import { RecipientView } from './views/RecipientView';

export const App: React.FC = () => {
  const [route, setRoute] = useState<{ path: string; id?: string }>({ path: 'create' });

  useEffect(() => {
    const parseCurrentRoute = () => {
      const pathname = window.location.pathname;
      const hash = window.location.hash;

      // Check pathname: /birthday/:id
      const birthdayMatch = pathname.match(/^\/birthday\/([^/?#]+)/);
      if (birthdayMatch) {
        return { path: 'birthday', id: birthdayMatch[1] };
      }

      // Check hash fallback: #/birthday/:id
      const hashMatch = hash.match(/^#\/birthday\/([^/?#]+)/);
      if (hashMatch) {
        return { path: 'birthday', id: hashMatch[1] };
      }

      // Otherwise Creator Mode (/ or /create)
      return { path: 'create' };
    };

    setRoute(parseCurrentRoute());

    const handleLocationChange = () => {
      setRoute(parseCurrentRoute());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  if (route.path === 'birthday' && route.id) {
    return <RecipientView birthdayId={route.id} />;
  }

  return <CreatorView />;
};

export default App;
