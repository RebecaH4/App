import React, { use } from 'react'

const Form = () => {
  return (
    <form className="flex flex-col">
          <h2 className="text-5xl text-[#73022C] text-center font-[Open_Sans] font-semibold"></h2>

          <label htmlFor="usuario" className="text-[#73022C] text-xl mt-4 font-[Open_Sans]">Correo</label>
          <input type="email" name="correo" id="correo" className="text-[#BF0436] font-[Open_Sans]  shadow-lg pl-3 border border-[#F9EFEC] rounded py-2 px-1 my-2 focus:outline-hidden focus:border-[#BF1BA4] focus-shadow-xl"/>
          <label htmlFor="password" className="text-[#73022C] mt-2 text-xl font-[Open_Sans]">Contraseña</label>
          <input type="password" id="password" className=" text-[#BF0436] font-[Open_Sans]  shadow-lg pl-3 border border-[#F9EFEC] rounded py-2 px-1 my-2 focus:outline-hidden focus:border-[#BF1BA4] focus-shadow-xl"/>

          <div className="flex justify-end">
            <button className="bg-[#73022C] text-white text-xl px-4 py-2 rounded-xl mt-3 font-[Open_Sans] cursor-pointer font-semibold shadow-xl hover:bg-[#EB7C84]">Ingresar</button>
          </div>
        </form>
  )
}

export default Form