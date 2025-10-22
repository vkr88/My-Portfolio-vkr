import './App.css'
import About from './components/About';
import Home from './components/Home';
import Navbar from './components/Navbar/Navbar';
import Projects from './components/Projects';
import DataLoop from './components/DataLoop';
import Footer from './components/Footer';
import Contect from './components/Contect';
import { Toaster } from 'react-hot-toast';
import Experiance from './components/Experiance';
function App() {

  return (

    <>

      <div className='bg-gradient-to-r to-slate-700 from-slate-800'>
        <Navbar></Navbar>
        <Home></Home>
        <DataLoop ></DataLoop>
        <Experiance></Experiance>
        <About></About>
        <Contect></Contect>
        <Footer></Footer>

      </div>
      <Toaster />
    </>
  )
}

export default App
