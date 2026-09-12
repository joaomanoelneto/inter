import styles from '../../css/Input.module.css'

export default function Input({id, className, type, placeholder, value, onChange, required, disabled}) {
    return (
        <>
            <input id={id} className={`${styles.input} ${className ?? ''}`} type={type} placeholder={placeholder} value={value} onChange={onChange} required={required} disabled={disabled}/>
        </>
    )
}