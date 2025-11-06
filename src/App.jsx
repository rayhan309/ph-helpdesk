import './App.css'
import Banner from './components/banner/Banner';
 import Footer from './components/footer/Footer';
import Navbar from './components/navber/Navber'
import IssusManegments from './components/issuseManegments/IssusManegments';
import { Suspense } from 'react';

const dataFetch = async () => {
  const res = await fetch('/data.json');
  return res.json();
}


function App() {

  const fetchPromiss = dataFetch()
  

  return (
    <>

    <h2>Hello!</h2>

      {/* nav ber */}
      <Navbar></Navbar>
  
      {/* issusge manegments */}
        <Suspense fallback={<h2>Loading.....</h2>}>
          <IssusManegments fetchPromiss={fetchPromiss}></IssusManegments>
        </Suspense>

      {/* footer */}
      <Footer></Footer>
    </>
  )
}

export default App;
