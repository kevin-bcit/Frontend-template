import { ReactNode, useReducer } from "react"
import loginUserReducer from "./reducer/loginUserReducer"
import LoginUserContext from "./context/loginUserContext"

interface Props {
    children: ReactNode
}

const AppProvider = ({ children }: Props ) => {
    const [ loginUser, dispatch ] = useReducer(loginUserReducer, "")
    return (
        <>
            <LoginUserContext.Provider value={{loginUser, dispatch}}>
                {children}
            </LoginUserContext.Provider>
        </>

    )
}

export default AppProvider