import { NavLink } from 'react-router-dom'
import { useState } from 'react'

import electronica from './../assets/images/electronica2.jpg'
import joyeria from './../assets/images/fondo-joyeria.jpg'
import moda from './../assets/images/dark-fondo-ropa.jpg'
import sigaComprando from './../assets/images/sigaComprando.jpg'

export const PublicityHome = () => {

  const [currentPosition, setCurrentPosition] = useState('mx-[0%]');

  const slicer = (position) => {
    switch (position) {
      case '1':
        setCurrentPosition('mx-[0%]');
        break;
      case '2':
        setCurrentPosition('mx-[-100%]');
        break;
      case '3':
        setCurrentPosition('mx-[-200%]');
        break;
      case '4':
        setCurrentPosition('mx-[-300%]');
        break;
    }
  }

  return (
    <article className={"w-[400%] h-screen flex transition-all duration-300 ease-in-out " + currentPosition}>
        <section className="w-[25%] h-screen relative">
          <img src={electronica} alt="electronica" className="absolute inset-0 w-full h-screen object-cover -z-10" />
          <div className="w-[40%] h-screen mx-[5%] flex flex-col items-center justify-center gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              Eletrônicos e informática
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[90%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-justify text-white">
              &nbsp;&nbsp;Explore nossas ofertas e encontre o dispositivo perfeito para suas necessidades.
            </p>
          </div>
        </section>
        <section className="w-[25%] h-screen relative">
          <img src={joyeria} alt="joyeria" className="absolute inset-0 w-full h-screen object-cover -z-10" />
          <div className="w-[30%] h-screen mx-[10%] flex flex-col items-center justify-center gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              Joalheria
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[80%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-justify text-gray-800">
              &nbsp;&nbsp;Descubra a beleza e a elegância das nossas joias, feitas com materiais de alta qualidade e design exclusivo.
            </p>
          </div>
        </section>
        <section className="w-[25%] h-screen relative">
          <img src={moda} alt="moda" className=" absolute inset-0 w-full h-screen object-cover -z-10" />
          <div className="w-[50%] h-screen mx-[25%] flex flex-col items-bottom justify-center gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              Roupas e moda feminina e masculina
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[60%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-center text-white">
              &nbsp;&nbsp;Explore nossa coleção de roupas e acessórios da moda, com peças versáteis e estilosas para todas as ocasiões.
            </p>
          </div>
        </section>
        <section className="w-[25%] h-screen relative">
          <img src={sigaComprando} alt="siga-comprando" className="absolute inset-0 w-full h-screen object-cover -z-10" />
          <div className="w-[35%] h-screen mx-[5%] flex flex-col items-center justify-center gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              O que você procura e muito mais
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[90%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-justify text-gray-800">
              &nbsp;&nbsp;Explore nossa ampla variedade de produtos e encontre exatamente o que você procura.
            </p>
          </div>
        </section>
        <section className="w-[100%] h-[5%] absolute bottom-0 left-0 flex justify-center items-center gap-4">
          <button onClick={() => slicer('1')} className="w-[15px] h-[15px] rounded-full border-2 border-white bg-gray-500 opacity-20 hover:opacity-80 hover:bg-orange-500"></button>
          <button onClick={() => slicer('2')} className="w-[15px] h-[15px] rounded-full border-2 border-white bg-gray-500 opacity-20 hover:opacity-80 hover:bg-orange-500"></button>
          <button onClick={() => slicer('3')} className="w-[15px] h-[15px] rounded-full border-2 border-white bg-gray-500 opacity-20 hover:opacity-80 hover:bg-orange-500"></button>
          <button onClick={() => slicer('4')} className="w-[15px] h-[15px] rounded-full border-2 border-white bg-gray-500 opacity-20 hover:opacity-80 hover:bg-orange-500"></button>
        </section>
      </article>
  )
}
