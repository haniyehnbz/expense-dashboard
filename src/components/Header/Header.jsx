import { Link } from 'react-router-dom';

function Header(){
return(
     <header>
        <nav>
            <Link to="/dashboard">داشبورد</Link>
            <Link to="/expenses">لیست هزینه‌ها</Link>
        </nav>
     </header>
)
}
export default Header;