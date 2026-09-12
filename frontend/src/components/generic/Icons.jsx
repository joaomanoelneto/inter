import styles from '../../css/Icons.module.css'

export default function Icons({className}) {
    return (
        <>
            <section className={`${styles.icons} ${className ?? ''}`}>
                <i className="bx bx-check-shield"></i>
                <i className='bx bx-help-circle'></i>
            </section>
        </>
    )
}