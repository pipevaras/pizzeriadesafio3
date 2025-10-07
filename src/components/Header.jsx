import React from 'react';
import fondoHeader from '../assets/Header.jpg';

const Header = () => {
    return (
        <>
            <div className="header-container" style={{marginBottom:'50px'}}>
                <img className="fondo-header" src={fondoHeader} alt="fondoHeader" />
                <div className="overlay-negro"></div>
                <div className="contenido-centro">
                    <h1 className="nombre-app">¡Pizzería Mamma Mia!</h1>
                    <h4 className="slogan-app">¡Tenemos las mejores pizzas que podrás encontrar!</h4>
                    <div className="linea-blanca"></div>                     
                </div>  
                          
            </div>
        </>
    );
};

export default Header;