import { useEffect, useState } from "react"
import NavBar from "./NavBar"
import userService from "./service/user-service"
import { User } from "./types"

const Dashboard = () => {

    const [ users, setUsers ] = useState<User[]>([])
    const [ error, setError ] = useState<string>("")
 
    useEffect(()=>{
        (async()=>{
            const { request } = userService.get()
            request
            .then(res=>{
                setUsers(res.data.data as User[])
        })
            .catch(err=>setError(err.message))

        })()
            
        
    },[])

    return (
    <>
        <NavBar/>
        <h1>This is the Dashboard</h1>
        <ul>
            {users.length > 0 && users.map((user, idx)=>(
                <li key={user.username+idx}>{user.id}: {user.username} - {user.email} - {user.createdAt}</li>
            ))}
        </ul>
        {error && <p>error</p>}

    </>)
}

export default Dashboard