import { useEffect } from "react"

export default function Post({children}) {
    useEffect(() => {
        console.log(children)
    }, [])
    return (
        <>

        </>
    )
}