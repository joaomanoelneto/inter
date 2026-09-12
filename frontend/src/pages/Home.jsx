import { useEffect, useState } from "react"
import { authAPi } from "../api"
import Sidebar from "../components/sidebar/Sidebar"
import styles from '../css/Home.module.css'
import Loading from "../components/loading/Loading"
import Icons from "../components/generic/Icons"
import Languages from "../components/generic/Languages"

export default function Home() {
    const token = localStorage.getItem("token")
    if (!token) {
        navigation.navigate("/login")
    }
    const format = new Intl.NumberFormat('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState()
    useEffect(() => {
        authAPi.get("/me")
            .then(resp => {
                setLoading(false)
                setUser(resp.data)
            })
            .catch(erro => console.error(erro));
    }, [])
    return (
        <main className={styles.main}>
            {loading ? (<Loading />) : (
                <>
                    <Sidebar className={styles.sidebar} select="home" />
                    <section className={styles.conteudo}>
                        <section className={styles.hello}>
                            <div className={styles.about}>
                                <span>Olá, {user.username}</span>
                                <span>Que bom te ver por aqui!</span>
                            </div>
                            <Icons />
                            <Languages />
                        </section>
                        <section className={styles.feed}>
                            <div className={styles.geral}>
                                <section className={styles.saldo}>
                                    <span className={styles.saldoSpan}>Saldo</span>
                                    <span className={styles.valorSaldo}>R$ {format.format(user.saldo)}</span>
                                </section>
                                <div className={styles.acoes}>
                                    
                                </div>
                            </div>
                            <div className={styles.posts}>

                            </div>
                        </section>
                    </section>
                </>
            )}
        </main>
    )
}