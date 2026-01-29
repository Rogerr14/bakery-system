import './login.style.css'
import bakeryLogo from '../../assets/bakery-logo.png'
import bakeryBanner from '../../assets/bakery-login.jpg'
import { useNavigate } from 'react-router-dom'


export default function LoginView(){
    const navigate = useNavigate()

    const handleLogin =  (e)=>{
       e.preventDefault()

    const formData = new FormData(e.target)
    const email = formData.get("email")
    const password = formData.get("password")
if (email === 'rogerruiz0906@gmail.com' && password === 'prueba123') {
      navigate('/home')
    }
    }


        return(
            <>
            <div className='login'>
                
                <div className='image-banner'>
                    <img src={bakeryBanner} alt="" />
                </div>
                <div className='form-auth'>
                    <div className='title'>
                        <span>
                            ¡Bienvenido!
                        </span>
                    </div>
                    <div className='logo-descrp'>
                        <h2>Dulces & Pasteleria</h2>
                    </div>
                    <form onSubmit={handleLogin}>

                    
                    <div className='form-login'> 
                        <input type="email" name="email" id="email" placeholder="correo@correo.com" />
                        <input type="password" name="password" id="password" placeholder="contraseña" />
                    </div>
                    <div className='button-form'>
                        <button  type='submit'>Iniciar sesión</button>
                        <button type="button" className='button-recovery'>Olvidé mi contraseña</button>
                    </div>
                    </form>
                </div>
                
            </div>
            </>
        )
}