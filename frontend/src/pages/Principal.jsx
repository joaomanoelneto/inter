import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import Home from "../layouts/Home"
import { authAPi } from "../api"

import Acao from "../components/generic/Acao"
import Post from "../components/posts/Post"

import styles from "../css/Principal.module.css"
import Porquinho from '../assets/porquinho.png'

export default function Principal() {
    const [posts, setPosts] = useState([
        // {
        //     dono: {
        //         nome: "Inter shop",
        //         username: "@intershop",
        //         verificado: true
        //     },
        //     conteudo: "Chegou o super 7 no Inter shop \n É sua chance de aproveitar"
        // }
    ])
    const [user, setUser] = useState()
    useEffect(() => {
        authAPi.get("/me")
            .then(resp => {
                setLoading(false)
                setUser(resp.data)
            })
            .catch(erro => console.error(erro));
    }, [])

    const [loading, setLoading] = useState(true)

    const format = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    const navigate = useNavigate()
    const token = localStorage.getItem("token")
    if (!token) {
        navigate("/login")
    }
    return (
        <Home user={user} loading={loading}>
            {!loading && <section className={styles.feed}>
                <div className={styles.geral}>
                    <section className={styles.saldo}>
                        <span className={styles.saldoSpan}>Saldo</span>
                        <span className={styles.valorSaldo}>R$ {format.format(user.saldo)}</span>
                    </section>
                    <div className={styles.acoes}>
                        <Acao to='/pix/' iconName="dollar">Pix</Acao>
                        <Acao to='/boleto/' iconName='scan'>Pagar</Acao>
                        <Acao to='/cartoes/' iconName='credit-card'>Cartões</Acao>
                    </div>
                    <div className={styles.paginas}>
                        <Link to='/porquinho/'>
                            <i className="bx bx-wallet"></i>
                            <span>Meu porquinho</span>
                        </Link>
                    </div>
                    <img src={Porquinho} className={styles.porquinho} />
                </div>
                <div className={styles.posts}>
                    {posts.length > 0 && posts.map(post => (<><Post /></>))}
                </div>
            </section>}
        </Home>
    )
}