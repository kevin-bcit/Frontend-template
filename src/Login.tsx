import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginService from './service/login-service'
import { useLoginUser } from './hooks/useLoginUser'


type LoginData = {
    email: string
    password: string
}

type LoginResponseData = {
    message: string
    user: string
    success: boolean
    
}

const Login = () => {

    const { dispatch } = useLoginUser()
    const navigate = useNavigate()
    const [loginData, setLoginData ] = useState<LoginResponseData>()
    const [email, setEmail ] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [error, setError ] = useState<string>("")
    
    const handleLoginClick = () => {
        const loginData: LoginData = {email: email, password: password}
        const { request } = LoginService.post(loginData)
        request
        .then(res=>{
            const data = res.data as LoginResponseData
            console.log(data)
            setLoginData(data)
            dispatch({type: 'LOGIN', user: data.user })
            data.success && navigate('/dashboard')
        })
        .catch(err=>{
            setError(err.message)
        })
    }

    return (
        <>
            <h1>Login</h1>
            <div>
                <div><label>Email: <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} ></input></label></div>
                <div><label>Password: <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)}></input></label></div>
                <div><button onClick={handleLoginClick}>Login</button></div>
            </div>
            <div>{loginData && <p>{loginData.message}</p>}</div>
            <div>{error && <p>{error}</p>}</div>

        </>
    )
}
export default Login