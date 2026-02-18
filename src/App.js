// import logo from './logo.svg';
// import './App.css';


// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>


//       </header>
//     </div>
//   );
// }

// export default App;




import React, { useState } from "react";
import "./App.css";

function App() {
  const price = 10;

  const [clothes, setClothes] = useState({
    Jacket: 5,
    Pants: 4,
    Scarf: 2,
    Pajamas: 5,
    Shirt: 6,
  });

  const [cart, setCart] = useState({
    Jacket: 0,
    Pants: 0,
    Scarf: 0,
    Pajamas: 0,
    Shirt: 0,
  });

  const [bill, setBill] = useState(0);

  const addItem = (item) => {
    if (clothes[item] === 0) return;

    setClothes({ ...clothes, [item]: clothes[item] - 1 });
    setCart({ ...cart, [item]: cart[item] + 1 });
    setBill(bill + price);
  };

  return (
    <div className="container">
      <h2>Clothing List</h2>
      <div className="row">
        {Object.keys(clothes).map((item) => (
          <button key={item} onClick={() => addItem(item)}>
            {item}:{clothes[item]}
          </button>
        ))}
      </div>

      <h2>Shopping Cart</h2>
      <div className="row">
        {Object.keys(cart).map((item) => (
          <button key={item}>
            {item}:{cart[item]}
          </button>
        ))}
      </div>

      <h2>Bill Amount is $ {bill}</h2>
    </div>
  );
}

export default App;
