import { Link } from "react-router-dom"

export default function Signup() {
    const onSubmit = (ev) => {
        ev.preventDefault()
    }

    return (
        <div className="login-signup-form animated fadeInDown">
            <div className="form">
                <form onSubmit={onSubmit}>
                    <div className="login_signup_h"><h2>Please signup</h2></div>
                    <input type="text" placeholder="Fullname"/>
                    <input type="email" placeholder="Email"/>
                    <input type="password" placeholder="Password"/>
                    <input type="password" placeholder="Password confirmation"/>
                    <button className="btn btn-block">SignUp</button>
                    <p className="message">
                        Already registered? <Link to="/login">Please, login</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}