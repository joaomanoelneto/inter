import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/form/Input";
import styles from '../css/Signup.module.css'
import Button from "../components/form/Button";
import api from "../api";
export default function Signup() {
    const [atual, setAtual] = useState(0)
    const [nome, setNome] = useState("")
    const [username, setUsername] = useState("")
    const [senha, setSenha] = useState("")
    const [confirmar, setConfirmar] = useState("")
    const navigate = useNavigate()
    const enviar = (e) => {
        e.preventDefault()
        if (nome == '' || username == '' || senha == '' || confirmar == '' || senha !== confirmar) {
            return
        }
        api.post("http://192.168.3.249.:8080/auth/signup",
            {
                nome: nome,
                username: username,
                senha: senha,
                confirmar: confirmar
            }
        )
        .then(response => navigate("/login"))
        .catch(erro => console.error(erro))
    }

    return (
        <main className={styles.signupMain}>
            <div className={styles.imgBanner}>
                <img src="https://cdn.bancointer.com.br/frontend-internet-banking-login/latest/817d7a5006595f3ecd2a3d39ac18d607.png" />
            </div>
            <section className={styles.formSection}>
                <img className={styles.logo} src="/logo.png" alt="" />
                <form className={styles.form} onSubmit={enviar}>
                    {atual == 0 && (<><div className={styles.labels}>
                        <label htmlFor="nome">Seu nome completo</label>
                        <Link to='/login/'>Já possuo conta <i className="bx bx-help-circle"></i></Link>
                    </div>
                    <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" type="text" />
                    <Button type="button" onClick={() =>  setAtual(prev => prev + 1)}>Continuar</Button></>)}
                    {atual == 1 && (<>
                        
                        <div className={styles.labels}>
                        <label htmlFor="username">Seu nome de usuario</label>
                    </div>
                    <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Seu username" type="text" />
                        
                    <Button type="button" onClick={() =>  setAtual(prev => prev + 1)}>Continuar</Button>
                    </>)}
                    {atual == 2 && (
                        <>
                            <div className={styles.labels}>
                        <label htmlFor="senha">Sua senha</label>
                    </div>
                    <Input id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Sua senha" type="password" />
                            <div className={styles.labels + " " + styles.labelEspaco}>
                        <label htmlFor="confirmar">Digite novamente sua senha</label>
                    </div>
                    <Input id="confirmar" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} placeholder="Confirme senha" type="password" />
                        
                    <Button type="submit">Continuar</Button>
                        </>
                    )}
                </form>
            </section>
        </main>
    )
}