import { Link } from 'react-router-dom'
import styles from '../../css/Sidebar.module.css'
export default function Sidebar({className, select}) {
    
    const verSelect = (liNome) => {
        if (liNome == select) {
            return styles.select
        }
    }

    return (
        <section className={styles.componente} >
            <div className={`${styles.main} ${className ?? ''}`}>
                <Link to="/"><img src="/logo.png" className={styles.logo}/></Link>
            <ol>
                <li className={verSelect('home')}><i className="bx bx-home"></i> Inicio</li>
                <li className={verSelect('invest')}><i className="bx bx-line-chart"></i>Invest</li>
                <li className={verSelect('forum')}><img src="/favicon.svg" /> Forum</li>
                <li className={verSelect('shop')}> <i className="bx bx-shopping-bag"></i> Shop</li>
                <li className={verSelect('todos')}> <i className="bx bx-menu"></i> Todos</li>
            </ol>
            </div>
        </section>
    )
}