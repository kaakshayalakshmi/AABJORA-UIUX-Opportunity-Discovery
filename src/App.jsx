import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useNavigate, Link } from 'react-router-dom';
import { PortalContext, Shell, api, request, mapLive, Empty } from './portal/common.jsx';
import { Home, Browse } from './portal/discovery.jsx';
import { Details, Auth } from './portal/account.jsx';
import { Dashboard, Admin } from './portal/dashboard.jsx';
import './styles/portal.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState([]);
  const [applications, setApplications] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState('');
  const [live, setLive] = useState([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState('');
  const liveRequest = useRef(false);
  const liveLoaded = useRef(false);
  const toastTimer = useRef(null);
  const navigate = useNavigate();
  const notify = (msg) => {
    clearTimeout(toastTimer.current);
    setMessage(msg);
    toastTimer.current = setTimeout(() => setMessage(''), 3500);
  };
  const loadOpportunities = useCallback(async () => {
    setLoading(true);
    setError('');
    try { setOpportunities((await api('/opportunities')).opportunities.filter(o=>o.source!=='Demo')); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);
  const refreshUserData = useCallback(async () => {
    try {
      const [s, a, n] = await Promise.all([api('/saved'), api('/applications'), api('/notifications')]);
      setSaved(s.saved); setApplications(a.applications); setNotifications(n.notifications);
    } catch (e) { console.warn(e.message); }
  }, []);
  const loadLive = useCallback(async (force = false) => {
    if ((liveLoaded.current && !force) || liveRequest.current) return;
    liveRequest.current = true;
    setLiveLoading(true); setLiveError('');
    try {
      const result = await api('/live');
      setLive(result.jobs.map(mapLive));
      if(result.unavailable) notify('Some sources are unavailable. Showing partial results.');
      liveLoaded.current = true;
    } catch (e) { setLiveError(e.message); }
    finally { liveRequest.current = false; setLiveLoading(false); }
  }, []);
  useEffect(() => {
    api('/opportunities').then(r => setOpportunities(r.opportunities.filter(o=>o.source!=='Demo'))).catch(e => setError(e.message)).finally(() => setLoading(false));
    api('/auth/me').then(r => setUser(r.user)).catch(() => {}).finally(() => setAuthLoading(false));
    return () => clearTimeout(toastTimer.current);
  }, []);
  useEffect(()=>{
    void Promise.resolve().then(()=>loadLive());
    const timer=setInterval(()=>loadLive(true),3600000);
    return ()=>clearInterval(timer);
  },[loadLive]);
  const userId = user?.id;
  useEffect(() => { if (userId) void Promise.resolve().then(refreshUserData); }, [userId, refreshUserData]);
  const toggleSave = async (o) => {
    if (!user) { navigate('/login', { state: { returnTo: `/opportunities/${o.id}` } }); return; }
    try {
      const exists = saved.some(s => s.id === o.id);
      await request(`/saved/${o.id}`, exists ? 'DELETE' : 'POST');
      setSaved(current => exists ? current.filter(s => s.id !== o.id) : [...current, o]);
      notify(exists ? 'Removed from saved opportunities' : 'Opportunity saved');
    } catch (e) { notify(e.message); }
  };
  const logout = async () => {
    try {
      await request('/auth/logout', 'POST'); setUser(null);
      setSaved([]); setApplications([]); setNotifications([]);
      notify('Signed out');
    } catch (e) { notify(e.message); }
  };
  const value = {user,setUser,authLoading,opportunities,loading,error,saved,applications,notifications,notify,loadOpportunities,refreshUserData,toggleSave,logout,live,liveLoading,liveError,loadLive,message};
  return <PortalContext.Provider value={value}>
    <Shell><Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/opportunities" element={<Browse/>}/>
      <Route path="/internships" element={<Browse key="intern" kind="internships"/>}/>
      <Route path="/jobs" element={<Browse key="jobs" kind="jobs"/>}/>
      <Route path="/opportunities/:id" element={<Details/>}/>
      <Route path="/live/:id" element={<Details external/>}/>
      <Route path="/register" element={<Auth register/>}/>
      <Route path="/login" element={<Auth/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="*" element={<section className="section"><Empty title="Page not found" action={<Link className="btn primary" to="/">Return home</Link>}/></section>}/>
    </Routes></Shell>
  </PortalContext.Provider>;
}

