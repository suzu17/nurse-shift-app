import { BrowserRouter, Routes, Route} from "react-router-dom"
import { Home } from "./pages/Home";
import {Members} from "./pages/Members"
import {Shift} from "./pages/Shift";
import {Settings} from "./pages/Settings";
import {Navbar} from "./_components/Navbar"

// import { useState } from 'react'
// import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/members" element={<Members />} />
        <Route path="/shift" element={<Shift />} />
        <Route path="/settings" element={<Settings />} />
      </Routes> 
    </BrowserRouter>
  );
};

export default App;


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
