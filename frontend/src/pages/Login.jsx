import { useState  } from 'react'
import styles from '../css/Login.module.css'

export default function Login() {
    const [senha, setSenha] = useState('')
    const valid = senha.length > 8
    const reqLogin = (e) => {
        e.preventDefault()
        console.log(senha);
    }
    return (
        <>
        <div className={styles.gradient}></div>
            <main className={styles.loginMain}>

                <section className={styles.icons}>
                    <i className="bx bx-check-shield"></i>
                    <i className='bx bx-help-circle'></i>
                </section>
                <section className={styles.loginItens}>
                    <section className={styles.headLogin}>
                        <img src="/logo.png" />
                        <span>Tudo oque você precisa, <b>em um só lugar.</b></span>
                    </section>

                    <section className={styles.loginForm}>
                        <div className={styles.userDiv}>
                            <div className={styles.userImg}><img src="/back.png" /></div>
                            <div className={styles.userDados}>
                                <span>@035.neto</span>
                                <span>***.000.000-**</span>
                            </div>
                            <span className={styles.logout}>Trocar</span>
                        </div>
                        <form className={styles.form} onSubmit={reqLogin}>
                            <input type="password" placeholder='Senha' value={senha} onChange={(e) => setSenha(e.target.value)} required/>
                            <button type='submit' disabled={!valid}>Entrar</button>
                            <button type='button'>Esqueci minha senha</button>
                        </form>
                    </section>
                </section>
            </main>
        </>
    )
}