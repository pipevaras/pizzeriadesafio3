import CardPizza from "./CardPizza";
import Header from "./Header";
import {pizzas} from '../otros/pizzas2'

const Home = () => {
  return (
    <>
        <Header/>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
        {pizzas.map((pizza, index) => (
          <CardPizza
            key={index}
            name={pizza.name}
            ingredients={pizza.ingredients}
            price={`${pizza.price}`}
            img={pizza.img}
          />
        ))}
      </div>
    </>
  );
};

export default Home;