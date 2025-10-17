

export interface LoginUserAction {
    type: 'LOGIN' | 'LOGOUT'
    user: string
}

const loginUserReducer = (loginUser: string, action: LoginUserAction): string => {
    console.log(action.user, loginUser)
    if(action.type === 'LOGIN') loginUser = action.user
    if(action.type === 'LOGOUT') loginUser === ""
    return loginUser
} 

export default loginUserReducer