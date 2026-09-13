import { useEffect, useState  } from 'react'
import styles from '../css/Login.module.css'
import Input from '../components/form/Input'
import Button from '../components/form/Button'
import api, { authAPi } from '../api'
import Icons from '../components/generic/Icons'
import { useNavigate } from 'react-router-dom'
import LinkCustom from '../components/generic/LinkCustom'

export default function Login() {
    const navigate = useNavigate()
    const [senha, setSenha] = useState('')
    const [username, setUsername] = useState('')
    const valid = senha.length > 4
    const reqLogin = (e) => {
        e.preventDefault()
        api.post("/auth/login", {
            username: username,
            senha: senha
        })
        .then(response => {
            localStorage.setItem("token", response.data.token)
            navigate("/")
        })
        .catch(erro => console.error(erro))
    }
    return (
        <>
        <div className={styles.gradient}></div>
            <main className={styles.loginMain}>

                <Icons />
                <section className={styles.loginItens}>
                    <section className={styles.headLogin}>
                        <img src="/logo.png" />
                        <span>Tudo oque você precisa, <b>em um só lugar.</b></span>
                    </section>

                    <section className={styles.loginForm}>
                        <form className={styles.form} onSubmit={reqLogin}>
                            <Input type="text" placeholder='Nome de usuario' value={username} onChange={(e) => setUsername(e.target.value)} required={true}/>
                            <Input type="password" placeholder='Senha' value={senha} onChange={(e) => setSenha(e.target.value)} required={true}/>
                            <Button type='submit' disabled={!valid}>Entrar</Button>
                            <button type='button'>Esqueci minha senha</button>
                        </form>
                        <LinkCustom to='/signup'>Ainda não possuo conta</LinkCustom>
                    </section>
                </section>
            </main>
        </>
    )
}