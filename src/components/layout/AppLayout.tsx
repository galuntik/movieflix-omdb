import { Film, Heart, Info, LogIn, LogOut, Plus, Search } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectAuthUser } from '@/store/modules/auth/authSelectors';
import { logoutUser } from '@/store/modules/auth/authThunks';
import type { NavigationLink } from '@/types/navigation';
import styles from './styles/AppLayout.module.css';

const links: Array<NavigationLink & { icon: typeof Search }> = [
  { label: 'Search', path: '/', icon: Search },
  { label: 'Create', path: '/create', icon: Plus },
  { label: 'Favorites', path: '/favorites', icon: Heart },
  { label: 'About', path: '/about', icon: Info }
];

export function AppLayout() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectAuthUser);
  const location = useLocation();

  function handleLogout() {
    dispatch(logoutUser());
  }

  return (
    <div className={styles['app-shell']}>
      <header className={styles.topbar}>
        <NavLink className={styles.brand} to="/">
          <Film className={styles['brand-icon']} aria-hidden="true" />
          <span>MovieFlix</span>
        </NavLink>
        <nav className={styles.nav} aria-label="Main navigation">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                className={({ isActive }) => `${styles['nav-link']} ${isActive ? styles.active : ''}`}
                to={link.path}
              >
                <Icon aria-hidden="true" size={18} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
        {user ? (
          <div className={styles['user-menu']}>
            <span className={styles['user-avatar']} aria-hidden="true">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <span className={styles['user-name']}>{user.name}</span>
            <Button type="button" variant="ghost" onClick={handleLogout}>
              <LogOut aria-hidden="true" size={17} />
              Log out
            </Button>
          </div>
        ) : (
          <NavLink className={styles['signin-link']} to="/login" state={{ from: location }}>
            <LogIn aria-hidden="true" size={17} />
            Sign in
          </NavLink>
        )}
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
