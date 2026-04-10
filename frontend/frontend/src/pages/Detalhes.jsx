import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api.js';

export default function Detalhes() {
    const { idinstrumentos } = useParams();
    const navigate = useNavigate();
    const [instrumentos, setInstrumentos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const carregarDetalhes = async () => {
            try {
                const response = await api.get(`/instrumentos/${idinstrumentos}`);
                setInstrumentos(response.data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                alert("Erro ao carregar detakhes do instrumento.");
                navigate('/');
            }
        };

        carregarDetalhes();
    }, [idinstrumentos, navigate]);

    if (loading) return <p>Carregando detalhes...</p>;
    if (!instrumentos) return <p>Instrumento nao encontrado </p>

    return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-indigo-600 p-6">
            <h2 className="text-2xl font-bold text-white text-center">Ficha Técnica</h2>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
            <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Identificação</p>
                <p className="text-lg font-semibold text-gray-800">#{instrumentos.idinstrumentos}</p>
            </div>
            <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Tipo</p>
                <p className="text-lg text-gray-700">{instrumentos?.tipo}</p>
            </div>
            </div>

            <div className="space-y-4 text-right">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                {instrumentos.estado_conservacao}
            </span>
            <p className="text-xl font-black text-indigo-600">
                {instrumentos.marca} <span className="text-gray-400 font-light">{instrumentos?.modelo}</span>
            </p>
            </div>
        </div>

        <div className="bg-gray-50 px-8 py-6 flex justify-between items-center">
            <button 
            onClick={() => navigate('/')}
            className="text-gray-500 hover:text-gray-700 font-medium transition"
            >
            ← Voltar para lista
            </button>
            <Link to={`/editar/${instrumentos.idinstrumentos}`}>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition">
                Editar Informações
            </button>
            </Link>
        </div>
        </div>
    </div>
    );
}