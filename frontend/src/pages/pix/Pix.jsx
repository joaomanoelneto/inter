import { useEffect, useState } from "react"
import Home from "../../layouts/Home"
import { authAPi } from "../../api"
import styles from '../../css/Pix.module.css'
import Primeira from "./Primeira"
import Segunda from "./Segunda"
import DefinirValor from "./DefinirValor"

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
                        {etapa === "segunda" && <Segunda setEtapa={setEtapa} setDestino={setDestino}/>}
                        {etapa === "valor" && <DefinirValor destino={destino} />}
                    </>
                )}
            </Home>
        </>
    )
}