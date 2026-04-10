import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Footer from './components/Footer.jsx';

import Lista from './pages/Lista';
import Formulario from './pages/Formulario';
import Detalhes from './pages/Detalhes';

function App() {
    return (
        
        <BrowserRouter>
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
            }}>

                <main style={{
                    flex: 1,
                    padding: '20px'
                }}>
                    <Routes>
                        <Route path="/" element={<Lista />} />
                        <Route path="/novo" element={<Formulario />} />
                        <Route path="/editar/:idinstrumentos" element={<Formulario />} />
                        <Route path="/detalhes/:idinstrumentos" element={<Detalhes />} />
                    </Routes>
                </main>

                <Footer />

            </div>
        </BrowserRouter>
    );
}

export default App;