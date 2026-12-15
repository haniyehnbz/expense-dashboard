import notFoundImage from '../assets/Frame.svg';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <div className={styles.container}>
      <img
        className={styles.image}
        src={notFoundImage}
        alt="صفحه مورد نظر پیدا نشد"
      />
    </div>
  );
}

export default NotFound;
