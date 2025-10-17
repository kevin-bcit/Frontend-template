import { Dispatch, createContext } from "react"
import { LoginUserAction } from '../reducer/loginUserReducer'

interface LoginUserContextType {
    loginUser: string
    dispatch: Dispatch<LoginUserAction>
}

const LoginUserContext =  createContext<LoginUserContextType>({} as LoginUserContextType)

export default LoginUserContext