import { NavLink } from "react-router-dom"
import Logo from "./../assets/Logos/Logo.png"
import Search from "./../assets/images/Search.png"

export const NavBar = () => {
    return (
        <nav className="bg-linear-to-t from-transparent to-gray-900/80 w-full px-[5%] fixed flex justify-between items-center z-10">
            <NavLink to="/">
                <img src={Logo} alt="Logo" className="w-[70px] h-[70px] object-contain" />
            </NavLink>
            <section className="bg-gray-800/70 flex items-center gap-2 border-[2px] border-orange-500 rounded-xl px-4">
                <input type="search" placeholder="Pesquisar" className="h-[30px] w-[400px] rounded-xl px-2 text-[14px] text-white placeholder:text-white focus:outline-none" />
                <button>
                    <img src={Search} alt="Search" className="w-[20px] h-[20px] object-contain invert" />
                </button>
            </section>
            <section className="flex items-center gap-4 text-[14px]">
                <NavLink className="text-white font-semibold flex flex-col justify-center items-center group" to="/Products">
                    Tudo
                    <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[100%] transition-all duration-300 ease-in-out"></div>
                </NavLink>
                <NavLink className="text-white font-semibold flex flex-col justify-center items-center group" to="/Favorite">
                    Favoritos
                    <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[100%] transition-all duration-300 ease-in-out"></div>
                </NavLink>
                <NavLink className="text-white font-semibold flex flex-col justify-center items-center group" to="/Car">
                    Carrinho
                    <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[100%] transition-all duration-300 ease-in-out"></div>
                </NavLink>
                <NavLink className="text-white font-semibold flex flex-col justify-center items-center group" to="/Login">
                    Iniciar sessão
                    <div className="w-[0%] h-[2px] bg-orange-500 group-hover:w-[100%] transition-all duration-300 ease-in-out"></div>
                </NavLink>
            </section>
        </nav>
    )
}
