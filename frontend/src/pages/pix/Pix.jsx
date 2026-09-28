import { useEffect, useState } from "react"
import Home from "../../layouts/Home"
import { authAPi } from "../../api"
import styles from '../../css/Pix.module.css'
import Primeira from "./Primeira"
import Segunda from "./Segunda"
import DefinirValor from "./DefinirValor"
import Chaves from "./Chaves"
import CadastrarChave from "./CadastrarChave"

export default function Pix() {
    const [loading, setLoading] = useState(true)
    const [me, setMe] = useState()
    const [etapa, setEtapa] = useState("primeira")
    const [destino, setDestino] = useState()


    useEffect(() => {
        authAPi.get("/me")
            .then(response => {
                setMe(response.data)
                setLoading(false)
            })
            .catch(erro => console.error(erro))
    }, [])

    return (
        <>
            <Home user={me} loading={loading}>
                {!loading && (
                    <>
                        {etapa === "primeira" && <Primeira setEtapa={setEtapa} styles={styles}/>}
                        {etapa === "segunda" && <Segunda setEtapa={setEtapa} setDestino={setDestino} styles={styles}/>}
                        {etapa === "valor" && <DefinirValor setEtapa={setEtapa} destino={destino} styles={styles} user={me} />}
                        {etapa === "chaves" && <Chaves setEtapa={setEtapa} styles={styles} user={me} />}
                        {etapa === "cadastrar" && <CadastrarChave setEtapa={setEtapa} styles={styles} user={me}/>}
                    </>
                )}
            </Home>
        </>
    )
}