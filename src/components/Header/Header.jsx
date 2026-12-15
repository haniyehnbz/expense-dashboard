import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import { Logo } from '../Icons/Icons';
function Header() {
  const location = useLocation();
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          {' '}
          <Logo />
        </div>
        <div className={styles.links}>
          <Link
            to="/dashboard"
            className={`${styles.link} ${
              location.pathname === '/dashboard' ? styles.active : ''
            }`}
          >
            داشبورد
          </Link>
          <Link
            to="/expenses"
            className={`${styles.link} ${
              location.pathname === '/expenses' ? styles.active : ''
            }`}
          >
            لیست هزینه‌ها
          </Link>
        </div>
      </nav>
    </header>
  );
}
export default Header;
