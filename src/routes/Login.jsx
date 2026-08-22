import { NavLink } from 'react-router-dom'
import { useState } from 'react'

import user from './../assets/images/user.png'
import login from './../assets/images/login.jpg'
import logo from './../assets/Logos/logo-2.png'

export const Login = () => {

  const [emailValue, setEmailValue] = useState("")
  const [validEmailStatus, setValidEmailStatus] = useState('hidden')

  const [passwordValue, setPasswordValue] = useState("")
  const [validPasswordStatus, setValidPasswordStatus] = useState('hidden')

  const emailRegex = /^[\w]+@[\w]+\.[a-zA-Z]{2,}$/i;
  const passwordRegex = /^[a-zA-Z0-9!?@#$%&*_\-\.]{5,}$/;

  const onEmailChange = ({ target }) => {
    setEmailValue(target.value)
  }
  const validEmail = () => {
    emailRegex.test(emailValue) ? setValidEmailStatus('hidden') : setValidEmailStatus('')
  }

  const onPasswordChange = ({ target }) => {
    setPasswordValue(target.value)
  }
  const validPassword = () => {
    passwordRegex.test(passwordValue) ? setValidPasswordStatus('hidden') : setValidPasswordStatus('')
  }

  return (
    <main className="w-full h-screen bg-cover flex" style={{ backgroundImage: `url(${login})` }}>
      <section className="w-[50%] h-screen flex justify-center items-center ">
        <form className="w-[450px] h-[550px] ml-[20%] bg-red-400 rounded-4xl mt-[5%] flex flex-col gap-8 justify-center items-center bg-transparent backdrop-blur-lg shadow-xl shadow-black/80">
          <img src={user} className='w-[100px] h-[100px] invert mb-[5%]' />
          <div>
            <input
              className="w-[300px] h-[40px] px-[15px] text-sm rounded-xl border-b-[1px] border-black focus:outline-none focus:shadow-lg focus:shadow-black/60"
              id="correo"
              type="email"
              value={emailValue}
              onChange={onEmailChange}
              onBlur={validEmail} />
            <p className={"text-red-600 text-xs text-center " + validEmailStatus}>Correo electrónico invalido</p>
            {/*<p className={ "text-red-600 text-xs text-center mt-[5px]"}>Correo electrónico incorrecto</p>*/}
          </div>
          <div>
            <input
              className="w-[300px] h-[40px] px-[15px] text-sm rounded-xl border-b-[1px] border-black focus:outline-none focus:shadow-lg focus:shadow-black/60"
              id="contraseña"
              type="password"
              value={passwordValue}
              onChange={onPasswordChange}
              onBlur={validPassword} />
            <p className={"text-red-600 text-xs text-center " + validPasswordStatus}>Contraseña invalido</p>
            {/*<p className={ "text-red-600 text-xs text-center mt-[5px] " +  }>Contraseña incorrecta</p>*/}
          </div>

          <button className="bg-dark-efecto2 w-[200px] h-[35px] font-bold text-white rounded-lg shadow-md shadow-black/60 border-2 active:shadow-none">Iniciar Sesión</button>
          <p className="text-sm">
            Aún no tienes cuenta? <NavLink to="/registrate" className="text-sm text-orange-500 cursor-default font-semibold">REGÍSTRATE AQUÍ</NavLink>
          </p>
        </form>
      </section>
      <section className='w-[50%] bg-linear-to-l from-black/50 to-transparent flex justify-center items-center'>
        <NavLink to={'/'} className="w-[200px] h-[200px]">
          <img src={logo} />
        </NavLink>
      </section>

    </main>
  )
}
