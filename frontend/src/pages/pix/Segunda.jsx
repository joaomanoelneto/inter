import { useState } from "react"
import { authAPi } from "../../api"
import styles from '../../css/Pix.module.css'

export default function Segunda({setEtapa, setDestino}) {
    const [chave, setChave] = useState("")
    const [conteudo, setConteudo] = useState("Continuar")
    const [disabled, setDisabled] = useState(!conteudo === "Continuar")
    const obter = (e) => {
        e.preventDefault()
        setConteudo("Carregando...")
        setDisabled(true)
        authAPi.get("/pay/obter?chave=" + chave)
        .then(response => {
            setDestino({chave: chave, nome: response.data.nome})
            setEtapa("valor")
        })
        .catch(erro => console.error(erro))
        .finally(fina => {
            setDisabled(false)
            setConteudo("Continuar")
        })

    }
    return (
        <section className={styles.main}>
            <div className={styles.nomePagina}>
                <div onClick={() => setEtapa("primeira")}><i className="bx bx-left-arrow-alt"></i> <span>Pagar com chave</span></div>
            </div>
            <form onSubmit={obter}>
                <section className={styles.to}>
                <h1>Para quem você quer pagar?</h1>
                <input type="text" value={chave} onInput={!disabled ? ((e) => setChave(e.target.value)) : undefined} placeholder="Digite a chave pix" />
            </section>
            <button className={styles.submit} disabled={disabled}>{conteudo}</button>
            </form>
        </section>
    )
}