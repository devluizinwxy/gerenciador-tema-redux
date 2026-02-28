import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from './store/themeSlice';
import './App.css';

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);
  const dispatch = useDispatch();

  const estiloPagina = {
    backgroundColor: darkMode ? '#1a1a1a' : '#ffffff',
    color: darkMode ? '#ffffff' : '#1a1a1a',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={estiloPagina}>
      <h1>Gerenciador de Estado Global</h1>
      <p>O tema atual é: <strong>{darkMode ? 'Escuro 🌙' : 'Claro ☀️'}</strong></p>
      
      <button 
        onClick={() => dispatch(toggleTheme())}
        style={{
          padding: '12px 24px',
          cursor: 'pointer',
          backgroundColor: '#646cff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem'
        }}
      >
        Trocar Tema Global
      </button>

      <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #646cff', borderRadius: '8px' }}>
        <p>Este estado está guardado no <strong>Redux Store</strong>.</p>
      </div>
    </div>
  );
}

export default App;
