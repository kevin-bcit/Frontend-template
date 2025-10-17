import { useContext } from "react"
import LoginUserContext from "../context/loginUserContext"

export const useLoginUser = () => {
    const {loginUser, dispatch} = useContext(LoginUserContext)

    return {loginUser, dispatch}
}