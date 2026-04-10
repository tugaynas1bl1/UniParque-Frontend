import React, { useState, useEffect } from 'react'
import LoginCard from '../components/LoginCard.jsx'
import RegisterCard from '../components/RegisterCard.jsx'
import car from '../assets/car-black.png'

const Login = () => {
  const [isLogin, setIsLogin] = useState(() => localStorage.getItem('authPage') !== 'register')
  const [translateDivX, setTranslateDivX] = useState(isLogin ? 6000 : -8100)
  const [translateCarX, setTranslateCarX] = useState(isLogin ? -500 : -600)
  const [translateInfoX, setTranslateInfoX] = useState(isLogin ? 0 : 7200)
  const [infoDiv, setInfoDiv] = useState(isLogin ? {
    header: "Hello, Welcome",
    description: "Don't have an Account?",
    button: "Register"
  } : {
    header: "Welcome Back!",
    description: "Already have an Account?",
    button: "Login"
  })

  useEffect(() => {
    document.body.style.overflowX = 'hidden'
  }, [])

  useEffect(() => {
    setTimeout(() => {
      setTranslateDivX(isLogin ? 0 : -8100)
    }, 50)
  }, [])

  const onRegisterClick = () => {
    if (infoDiv.button === "Register") {
      setTranslateDivX(-8100)
      setTranslateCarX(-600)
      localStorage.setItem('authPage', 'register')

      setTimeout(() => {
        setIsLogin(false)
        setTranslateInfoX(7200)
        setInfoDiv({
          header: "Welcome Back!",
          description: "Already have an Account?",
          button: "Login"
        })
      }, 1000)

    } 
    onGoLogin()
  }

  const onGoLogin = () => {
    if (infoDiv.button === "Login") {
      setTranslateDivX(0)
      setTranslateCarX(-500)
      localStorage.setItem('authPage', 'login')

      setTimeout(() => {
        setIsLogin(true)
        setTranslateInfoX(0)
        setInfoDiv({
          header: "Hello, Welcome",
          description: "Don't have an Account?",
          button: "Register"
        })
      }, 1000)
    }
  }

  return (
    <div className="z-3 min-h-screen flex items-center justify-between px-20 bg-white overflow-hidden">

      <div
        style={{
          transform: `translateX(${translateDivX}px)`,
          transition: 'transform 2s cubic-bezier(0.4, 0, 0.2, 0.8)',
        }}
        className="
          absolute top-0 left-210
          h-full w-2000
          rounded-[200px]
          bg-gradient-to-r
          from-[#7a1500] to-[#103465]
          border-2 border-white
          z-50
          overflow-hidden
          flex flex-col items-center justify-center gap-10
        "
      >

        <div className='absolute left-30 top-[30%] gap-10 flex flex-col justify-center items-center'
          style={{
            transform: `translateX(${translateInfoX}px)`,
            transition: 'transform 1s cubic-bezier(0.4, 0, 0.2, 0.8)'
          }}
        >
          <p className="text-white text-center text-[72px] font-bold z-10 drop-shadow-lg">
            {infoDiv.header}
          </p>

          <img
            style={{
              transform: `translateX(${translateCarX}px)`,
              transition: 'transform 2s cubic-bezier(0.4, 0, 0.2, 0.8)'
            }}
            className='z-50 rotate-180 absolute'
            src={car}
            alt="Car"
          />

          <p className="text-white/80 text-md z-10 drop-shadow-lg">
            {infoDiv.description}
          </p>

          <button
            onClick={onRegisterClick}
            className="text-white cursor-pointer hover:scale-120 justify-self-center outline-none text-xl border-1 border-white rounded-4xl w-60 h-13 z-10 drop-shadow-lg transition-all duration-300"
          >
            {infoDiv.button}
          </button>
        </div>
      </div>


      <div
        style={{ transition: 'opacity 500ms ease, transform 700ms cubic-bezier(0.77,0,0.18,1)' }}
        className={`z-10 ${isLogin ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20 pointer-events-none'}`}
      >
        <LoginCard />
      </div>


      <div
        style={{ transition: 'opacity 500ms ease 200ms, transform 700ms cubic-bezier(0.77,0,0.18,1)' }}
        className={`z-10 ml-auto ${!isLogin ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20 pointer-events-none'}`}
      >
        <RegisterCard onGoLogin={onGoLogin} />
      </div>

    </div>
  )
}

export default Login