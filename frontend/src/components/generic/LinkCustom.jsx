import { Link } from "react-router-dom";
import styles from '../../css/LinkCustom.module.css'

export default function LinkCustom({to, children}) {
    return (
        <>
            <Link to={to} className={styles.link}>{children}</Link>
        </>
    )
}