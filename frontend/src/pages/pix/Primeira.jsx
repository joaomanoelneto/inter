import { Link } from "react-router-dom"
import Chaves from '../../assets/chaves.png'



export default function Primeira({setEtapa, styles}) {
    return (
        <section className={styles.main}>
            <div className={styles.nomePagina}>
                <Link to='/'><i className="bx bx-left-arrow-alt"></i> <span>Pix</span></Link>
            </div>
            <div className={styles.act} onClick={() => setEtapa("segunda")}>Pagar <i className='bx bx-chevron-right'></i></div>
            <div className={styles.act} onClick={() => alert("em dev")}>Receber <i className='bx bx-chevron-right'></i></div>
            <section className={styles.acoes}>
                <div className={styles.acao} onClick={() => setEtapa("chaves")}>
                    <i className="bx bx-key"></i>
                    <span>Minhas chaves Pix</span>
                </div>
            </section>
            <img src={Chaves} className={styles.chavesImg} />
        </section>
    )
}