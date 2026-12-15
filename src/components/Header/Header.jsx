import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import { Logo} from '../Icons/Icons';
function Header(){
return(
     <header className={styles.header}>
        <nav className={styles.nav}>
            <div className={styles.logo}> <Logo /></div>
            <Link to="/dashboard" className={styles.link} >داشبورد</Link>
            <Link to="/expenses" className={styles.link} >لیست هزینه‌ها</Link>
        </nav>
     </header>
)
}
export default Header;