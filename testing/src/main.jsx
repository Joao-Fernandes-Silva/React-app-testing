import { createRoot } from 'react-dom/client';
import Car from './vehicle.jsx';
import Client from './client.jsx';
import Parent from './childten.jsx';
import Shoot from './weapon.jsx';
import Control from './game.jsx';

function Garage() {
  const cars = [
    { brand: "Toyota", color: "Red", kms: 50000 },
    { brand: "BMW", color: "Blue", kms: 43000 },
    { brand: "Fiat", color: "Yello", kms: 103000 },
    { brand: "Volvo", color: "Black", kms: 26000 }
  ];

  return (
    <table>
      <thead>
        <tr>
          <th>Car Brand</th>
          <th>Car Color</th>
          <th>Car Km's</th>
        </tr>
      </thead>
      <tbody>
        {cars.map((car, index) => (
          <Car key={index} brand={car.brand} color={car.color} kms={car.kms} />
        ))}
      </tbody>

    </table>
  );
}

function ClientList() {
  const clients = [
    { id: 1, name: "Milo", age: 28, carId: 3 },
    { id: 2, name: "Kida", age: 27, carId: 2 },
    { id: 3, name: "Mole", age: 30, carId: 1 }
  ];

  return (
    <table>
      <thead>
        <tr>
          <th>Client Id</th>
          <th>Name</th>
          <th>Age</th>
          <th>Car Id</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <Client key={client.id} {...client} />
        ))}
      </tbody>

    </table>
  );
}

function Destructuring({ color }) {
  return (
    <h2>This is a cool {color} car</h2>
  )
}

function DestructuringRest({color, brand, ...rest}) {
  return (
    <h2>This is a {brand} {rest.model} and it's {color}</h2>
  )
}


createRoot(document.getElementById('root')).render(
  <>
    {/* <Garage />
    <ClientList />
    <Destructuring brand="Ford" model="Mustang" color="red" year={1969} />
    <DestructuringRest brand="Ford" model="Mustang" color="red" year={1969} />
    <Parent /> */}
    <Shoot />
    <Control control={true}/>
  </>
)
