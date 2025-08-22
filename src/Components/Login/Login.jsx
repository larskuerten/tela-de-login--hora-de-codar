import { FaUser, FaLock } from 'react-icons/fa'
import './Login.css'

const Login = () => {
    return (
        <div className='container'>
            <form>
                <h1>Acesse o sistema</h1>
                <div className='input-field'>
                    <input type="email" name="" id="email" placeholder="E-mail" />
                    <FaUser className='icon' />
                </div>
                <div className='input-field'>
                    <input type="password" name="" id="password" placeholder="Senha" />
                    <FaLock className='icon' />
                </div>
                <div className="recall-forget">
                    <label>
                        <input type="checkbox" />
                        Lembre de mim
                    </label>
                    <a href="#">Esqueceu a senha?</a>
                </div>
                <button>Entrar</button>
                <div className="signup-link">
                    <p>Não tem uma conta? <a href="#">Registrar</a></p>
                </div>
            </form>
        </div>
    )
}

export default Login