import { useState } from "react"
import { authAPi } from "../../api"

export default function DefinirValor({ styles, destino, setEtapa, user}) {
    const format = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    const [oculto, setOculto] = useState(true)
    const [valor, setValor] = useState("0.0")
    const disabled = valor >= 0.01

    const modificar = (e) => {
        const value = e.target.value
        const valorValido = /^\d+(\.\d{1,2})?$/.test(value);
        valorValido && setValor(value)
    }

    const pagar = (e) => {
        if (valor < 0.01 || valor > user.saldo) {
            return
        }
        authAPi.post("/pay", {chave: destino.chave, valor: valor})
        .then(response => alert("foi"))
        .catch(erro => console.error(erro))
    }
    return (
        <section className={styles.main}>
            <div className={styles.nomePagina}>
                <div onClick={() => setEtapa("primeira")}><i className="bx bx-left-arrow-alt"></i> <span>Valor a pagar</span></div>
            </div>
            <div className={styles.saldoConta}>
                <span>Saldo em conta</span>
                <div>
                    <span>R$</span>
                    <div className={styles.divOculto}><span>{format.format(user.saldo)}</span>{oculto && <span className={styles.oculto}></span>}</div>
                    <i onClick={(e) => setOculto(!oculto)} className={`bx bx-${oculto ? 'show' : 'hide'}`}></i>
                </div>
            </div>
            <div className={styles.valorPix}>
                <span>R$</span>
                <input type="number" step=".01" value={valor} onInput={modificar}/>
            </div>
            <div className={styles.payTo}>
                <span>Pagar para</span>
                <h2>{destino.nome}</h2>
            </div>
            <button onClick={pagar} className={styles.submit} disabled={!disabled}>Continuar</button>
        </section>
    )
}