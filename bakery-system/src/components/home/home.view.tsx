
import { useState } from 'react'
import './home.style.css'

export default function HomePage(){
    const [orders, setOrders] = useState(0);



    return(
        <>
             <div className="home">

                <nav className="nav-bar">
                    <span>
                        Logo
                    </span>
                    <ul className="nav-elements">
                        <li>
                            Pedidos
                        </li>
                        <li>
                            Historial
                        </li>
                        <li>
                            Cerrar Sesion
                        </li>
                    </ul>
                </nav>
                <main>
                    <h2>
                        Hoy tienes <span>{orders}</span> pedidos
                    </h2>
                    {(orders>=1 )?<>
                    Gestionar Pedidos
                    </>:<>
                        Ingresa Pedidos
                    </>}
                </main>
                <div>
                    <h3>Ultimos Pedidos Despachados</h3>
                    <table>
                    
                    </table>
                </div>
             </div>
        </>
    )
}