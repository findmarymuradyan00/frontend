import { useCallback, useEffect, useState } from "react"
import { Http } from "../../configs/api"

interface UseGetReturn<T>{
    loading:boolean
    error:string
    data: T|null
    refetch:()=>Promise<void>
}

export const useGet = <T>(path:string):UseGetReturn<T> =>{
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<T | null>(null)
    const [error, setError] =useState("")

    const refetch = useCallback( async ()=>{
        try{
            setLoading(true)
            const response = await Http.get<T>(path)
            setData(response.data)
        }
        catch(err){
            setError(err instanceof Error ? err.message : "smth wrrong")
        }finally{
            setLoading(false)
        }
    }, [path])

    useEffect(()=>{
        refetch()
    },[refetch])

    return {loading, data, error, refetch}


}