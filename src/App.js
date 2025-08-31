import { useState } from 'react';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import Alert from './Components/Alert';
import './App.css';


function App() {
const [mode, setMode] = useState('light');
const [alert, setAlert] = useState(null);

const handleAlert = (message, type) => {
  setAlert({
    message,
    type
  })
  setTimeout(() => {
    setAlert(null);
  }, 1200);
}
const handleMode = () => {
if (mode === 'light') {
handleAlert('Dark Mode Enabled', 'success');
setMode('dark');
document.body.style.backgroundColor = '#262c5b';
document.body.style.color = 'white';
} else {
handleAlert('Light Mode Enabled', 'success'); 
setMode('light');
document.body.style.backgroundColor = 'white';  
document.body.style.color = 'black';
}
}

  return (
    <>

    <Navbar click={handleMode} title="TextFormatter" mode={mode} />
    <Alert alert={alert} />
    <TextForm showAlert={handleAlert} mode={mode}/>
    </>
  );
}

export default App;
