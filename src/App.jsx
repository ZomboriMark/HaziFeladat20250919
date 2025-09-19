import Hobbi from './components/Hobbi.jsx';
import Konyvek from './components/Konyvek.jsx';

import './css/global.css';

function App() {
  var nev = 'Mekk Elek';
  const szulNap = {
    ev: 2000,
    ho: 'január',
    nap: 1
  }

  const getFavColor = () => 'zöld';

  const nevStilus = {
    fontSize: "1.5em",
    fontWeight: "bold"
  }
  

  return (
    <>
      <h1 style={ { textAlign: "center"} }>Első react alkalmazásom</h1>
      <p>Helló Világ</p>
      <p style={nevStilus}>Az én nevem {nev}</p>
      <p>Én {szulNap.ev}. év {szulNap.ho} hónapjának {szulNap.nap} napján születtem</p>
      <p>A kedvenc színem a {getFavColor()}</p>
      
      <div>
      <h1>Kedvenc személyek</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <Card 
          image="https://upload.wikimedia.org/wikipedia/commons/8/85/Keanu_Reeves_2019.jpg"
          name="Keanu Reeves"
          birth="1964. szeptember 2."
          place="Bejrút, Libanon"
        />
        <Card 
          image="https://upload.wikimedia.org/wikipedia/commons/0/0d/Cristiano_Ronaldo_2018.jpg"
          name="Cristiano Ronaldo"
          birth="1985. február 5."
          place="Funchal, Portugália"
        />
        <Card 
          image="https://upload.wikimedia.org/wikipedia/commons/1/17/Emma_Watson_2013.jpg"
          name="Emma Watson"
          birth="1990. április 15."
          place="Párizs, Franciaország"
        />
      </div>
    </div>
      <Hobbi />
      <Konyvek />

    </>
    
  )
}

export default App
