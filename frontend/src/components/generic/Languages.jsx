import styles from '../../css/Languages.module.css'
export default function Languages({className}) {
    return (
        <section className={`${styles.icons} ${className ?? ''}`}>
            <div className={styles.select}>
            <img src="https://central-imagens.bancointer.com.br/fed98a5a/ic_flag_brazil_rounded.webp" /></div>
            <div>
            <img src="https://central-imagens.bancointer.com.br/fed98a5a/ic_flag_united_states_rounded.webp" /></div>
        </section>
    )
}