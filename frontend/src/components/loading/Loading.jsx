import styles from '../../css/Loading.module.css'

export default function Loading() {
    return (
        <section className={styles.loading}>
            <img src="/logo.png" className={styles.logo}/>
            <span>carregando...</span>
        </section>
    )
}