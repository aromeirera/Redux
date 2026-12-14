import React from 'react'
import { useDispatch } from 'react-redux'
import { login ,logout} from '../Features/User'
function Login(){
    const dispatch=useDispatch()
    return (
        <div>
            <button onClick={()=>{
                dispatch(login({name:"Pedro",age:20,email:"pedro@gmail.com"}))
            }}
            className='bg-amber-200'>
                Login</button>
                 <button onClick={()=>{
                dispatch(logout ())
            }}
            className='bg-amber-200'>
                LogOut</button>
        </div>
    )
}
export default Login 