import { useEffect } from "react"

export default function Chaves({ setEtapa, styles, user }) {
    const chavesEnum = {
        cpf: "CPF",
        telefone: "Celular",
        email: "E-mail",
        aleatoria: "Chave aleatória"
    }
    const copy = async (texto) => {
        navigator.clipboard.writeText(texto)
        .then(alert("Chave copiada!"))
        .catch(erro => console.error(erro))
    };
    return (
        <section className={styles.main}>
            <div className={styles.nomePagina}>
                <div onClick={() => setEtapa("primeira")}><i className="bx bx-left-arrow-alt"></i> <span>Minhas chaves</span></div>
            </div>
            <div className={styles.gerenciar}>
                <span>Gerenciar chaves</span>
                <section>
                    {user?.chaves.map(chave => (
                            <div className={styles.chave} key={chave.chave}>
                                <i className="bx bx-check"></i>
                                <div>
                                    <span className={styles.tipoChaveSpan}>{chavesEnum[chave.tipo]}</span>
                                    <span>Chave: {chave.chave}</span>
                                    <span className={styles.copiarChave} onClick={() => copy(chave.chave)}>Copiar chave</span>
                                </div>
                            </div>
                    ))}
                </section>
            </div>
            <button className={styles.submit} onClick={() => setEtapa("cadastrar")}>Cadastrar nova chave</button>
        </section>
    )
}