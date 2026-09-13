import Sidebar from "../components/sidebar/Sidebar"
import styles from '../css/Home.module.css'
import Loading from "../components/loading/Loading"
import Icons from "../components/generic/Icons"
import Languages from "../components/generic/Languages"
import DivCor from "../components/generic/DivCor"

export default function Home({children, user, loading}) {
    return (
        <>
            <DivCor className={styles.corBack}/>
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
                            {children}
                        </section>
                    </>
                )}
            </main>
        </>
    )
}