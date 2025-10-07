import { useState } from "react";
import CloseEye from "../assets/iconos/CloseEye.ico";
import OpenEye from "../assets/iconos/OpenEye.ico";

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password1, setPassword1] = useState("");
    const [errorDatos, setErrorDatos] = useState(false);
    const [validaPassword, setValidaPassword] = useState(false);
    const [mostrarPassword1, setMostrarPassword1] = useState(false);
    const [mostrarPassword2, setMostrarPassword2] = useState(false);

    const toggleMostrarPassword1 = () => {
        setMostrarPassword1(!mostrarPassword1);
    };

    const toggleMostrarPassword2 = () => {
        setMostrarPassword2(!mostrarPassword2);
    };

    const validarDatos = (e) => {
        e.preventDefault();
        if (!email.trim() || !password.trim() || !password1.trim()) {
            setErrorDatos(true);
            setValidaPassword(false);
            return;
        } else if (
            password.length < 6 ||
            password1.length < 6 ||
            password !== password1
        ) {
            setValidaPassword(true);
            setErrorDatos(false);
            return;
        }

        setErrorDatos(false);
        setValidaPassword(false);
        setMostrarPassword1(false);
        setMostrarPassword2(false);
        setEmail("");
        setPassword("");
        setPassword1("");
        alert("Felicidades, te has registrado con éxito!");
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>

            <div
                style={{
                    flex: 1,
                    backgroundColor: "#f0f0f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <h2 style={{ fontSize: "3rem" }}>Register</h2>
            </div>


            <div
                style={{
                    flex: 2,
                    padding: "40px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                }}
            >
                <form onSubmit={validarDatos} style={{ maxWidth: "400px" }}>
                    {errorDatos && (
                        <p className="error" style={{ color: "white" }}>
                            Se deben completar todos los campos
                        </p>
                    )}
                    {validaPassword && (
                        <p className="error" style={{ color: "white" }}>
                            Los Passwords ingresados no pueden contener menos de 6 caracteres
                            y deben ser iguales
                        </p>
                    )}


                    <div className="form-group" style={{ marginBottom: "20px" }}>
                        <label>Ingrese su Email:</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            style={{ width: "100%", padding: "8px" }}
                        />
                    </div>

                    <div
                        className="form-group"
                        style={{
                            marginBottom: "20px",
                            position: "relative",
                        }}
                    >
                        <label>Ingrese su contraseña:</label>
                        <input
                            type={mostrarPassword1 ? "text" : "password"}
                            name="password"
                            className="form-control"
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            style={{ width: "100%", padding: "8px", paddingRight: "40px" }}
                        />
                        <button
                            type="button"
                            onClick={toggleMostrarPassword1}
                            className="btn btn-light"
                            style={{
                                position: "absolute",
                                right: "5px",
                                top: "35px",
                                border: "none",
                                background: "none",
                                padding: 0,
                            }}
                        >
                            <img
                                src={mostrarPassword1 ? CloseEye : OpenEye}
                                alt="Ojo"
                                style={{ height: "20px" }}
                            />
                        </button>
                    </div>


                    <div
                        className="form-group"
                        style={{ marginBottom: "20px", position: "relative" }}
                    >
                        <label>Ingrese nuevamente su contraseña:</label>
                        <input
                            type={mostrarPassword2 ? "text" : "password"}
                            name="password1"
                            className="form-control"
                            onChange={(e) => setPassword1(e.target.value)}
                            value={password1}
                            style={{ width: "100%", padding: "8px", paddingRight: "40px" }}
                        />
                        <button
                            type="button"
                            onClick={toggleMostrarPassword2}
                            className="btn btn-light"
                            style={{
                                position: "absolute",
                                right: "5px",
                                top: "35px",
                                border: "none",
                                background: "none",
                                padding: 0,
                            }}
                        >
                            <img
                                src={mostrarPassword2 ? CloseEye : OpenEye}
                                alt="Ojo"
                                style={{ height: "20px" }}
                            />
                        </button>
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Enviar
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;
