import styles from '../../css/Button.module.css'
export default function Button({type, disabled=false, children, onClick}) {
    return (
        <>
            <button className={styles.button} type={type} disabled={disabled} onClick={onClick}>{children}</button>
        </>
    )
}