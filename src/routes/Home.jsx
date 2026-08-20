import { NavLink } from 'react-router-dom'

import electronica from './../assets/images/electronica2.jpg'
import joyeria from './../assets/images/fondo-joyeria.jpg'
import moda from './../assets/images/dark-fondo-ropa.jpg'
import sigaComprando from './../assets/images/sigaComprando.jpg'

export const Home = () => {
  return (
    <main className="w-full h-[100%]">
      <article className="w-[400%] h-screen flex">
        <section className="w-[25%] h-screen relative">
          <img src={electronica} alt="electronica" className="w-full h-screen object-cover" />
          <div className="absolute w-[35%] h-auto top-[35%] left-[5%] flex flex-col gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              Eletrônicos e informática
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[50%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-justify text-white">
              &nbsp;&nbsp;Explore nossas ofertas e encontre o dispositivo perfeito para suas necessidades.
            </p>
          </div>
        </section>
        <section className="w-[25%] h-screen relative">
          <img src={joyeria} alt="joyeria" className="w-full h-screen object-cover" />
          <div className="absolute w-[35%] h-auto top-[55%] left-[5%] flex flex-col gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              Joalheria
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[15%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-justify text-gray-800">
              &nbsp;&nbsp;Descubra a beleza e a elegância das nossas joias, feitas com materiais de alta qualidade e design exclusivo.
            </p>
          </div>
        </section>
        <section className="w-[25%] h-screen relative">
          <img src={moda} alt="moda" className="w-full h-screen object-cover" />
          <div className="absolute w-[50%] h-auto top-[80%] left-[25%] flex flex-col gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              Roupas e moda feminina e masculina
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[50%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-center text-white">
              &nbsp;&nbsp;Explore nossa coleção de roupas e acessórios da moda, com peças versáteis e estilosas para todas as ocasiões.
            </p>
          </div>
        </section>
        <section className="w-[25%] h-screen relative">
          <img src={sigaComprando} alt="siga-comprando" className="w-full h-screen object-cover" />
          <div className="absolute w-[35%] h-auto top-[60%] left-[5%] flex flex-col gap-4">
            <NavLink to="/" className="text-[30px] text-orange-500 text-center font-bold group flex flex-col items-center">
              O que você procura e muito mais
              <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[75%] transition-all duration-300 ease-in-out"></div>
            </NavLink>
            <p className="text-[16px] text-justify text-gray-800">
              &nbsp;&nbsp;Explore nossa ampla variedade de produtos e encontre exatamente o que você procura.
            </p>
          </div>
        </section>
        <section>
          <div>

          </div>
          <div>

          </div>
        </section>
      </article>
    </main>
  )
}
