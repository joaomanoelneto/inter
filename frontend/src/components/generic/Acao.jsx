import { Link } from "react-router-dom";
import styles from '../../css/Acao.module.css'

export default function Acao({to, iconName, children}) {
    return (
        <>
            <Link to={to} className={styles.acao}><i className={`bx bx-${iconName}`}></i>{children}</Link>
        </>
    )
}