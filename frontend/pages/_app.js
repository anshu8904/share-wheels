import { createContext, useContext, useEffect, useState } from 'react';
import '../styles/globals.css';
import { onAuth, getUserProfile } from '../lib/auth';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export default function App({ Component, pageProps }) {
  const [user, setUser]       = useState(undefined); // undefined = loading
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const unsub = onAuth(async (firebaseUser) => {
      if (firebaseUser) {
        const prof = await getUserProfile(firebaseUser.uid);
        setProfile(prof);
        setUser(firebaseUser);
      } else {
        setUser(null);
        setProfile(null);
      }
    });
    return unsub;
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile }}>
      <Component {...pageProps} />
    </AuthContext.Provider>
  );
}
