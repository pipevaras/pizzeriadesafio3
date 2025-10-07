import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import PizzaIcon from '../assets/iconos/Pizza.ico';
import ShopIcon from '../assets/iconos/Shop.ico';
import Ojos from '../assets/iconos/Ojos.ico';

const CardPizza = ({ name, ingredients, price, img }) => {
  const formattedPrice = Number(price).toLocaleString('es-CL');

  return (
    <Card
      style={{
        width: '22rem',
        minHeight: '500px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 0 5px rgba(0,0,0,0.1)',
        border: '1px solid #ccc'
      }}
    >
      <Card.Img
        variant="top"
        src={img}
        style={{ height: '220px', objectFit: 'cover' }}
      />
      <Card.Body
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ borderBottom: '1px solid #ddd', paddingBottom: '0.5rem' }}>
          <Card.Title style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{name}</Card.Title>
        </div>


        <div style={{ borderBottom: '1px solid #ddd', padding: '0.5rem 0' }}>
          <Card.Text style={{ marginBottom: '0.5rem' }}>
            <div>
              <p style={{ opacity: '0.55', margin: 0 }}>Ingredientes:</p>
              <ul style={{ paddingLeft: 0, margin: 0, listStyleType: 'none' }}>
                {ingredients.map((ingrediente, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>
                    <img
                      src={PizzaIcon}
                      alt="PizzaIcon"
                      style={{ height: '17px', marginRight: '5px' }}
                    />
                    {ingrediente}
                  </li>
                ))}
              </ul>
            </div>
          </Card.Text>
          <p
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: 0
            }}
          >
            ${formattedPrice}
          </p>
        </div>


        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            marginTop: '1rem',
            paddingTop: '0.5rem'
          }}
        >
          <Button
            variant="light"
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #ccc'
            }}
          >
            <span style={{ marginRight: '6px' }}>Ver más</span>
            <img src={Ojos} alt="Ojos" style={{ height: '17px' }} />
          </Button>

          <Button
            variant="dark"
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #ccc'
            }}
          >
            <span style={{ marginRight: '6px' }}>Añadir</span>
            <img src={ShopIcon} alt="ShopIcon" style={{ height: '17px' }} />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CardPizza;