import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';



export default function Lista() {
    const [instrumentos, setInstrumentos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(null);

    const [paginaAtual, setPaginaAtual] = useState(1);
    const intensPorPagina = 5;

    useEffect(() => {
        carregarInstrumentos();
    }, []);

    const carregarInstrumentos = async () => {
        try {
            const response = await api.get('/instrumentos');
            setInstrumentos(response.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setErro('Erro ao carregar os instrumentos.');
            setLoading(false);
        }
    };

    const deletarInstrumento = async (idinstrumentos) => {
        if (window.confirm('Tem certeza que deseja excluir este instrumento?')) {
            try {
                await api.delete(`/instrumentos/${idinstrumentos}`);
                alert('Instrumento excluído com sucesso !!');
                setInstrumentos(instrumentos.filter(inst => inst.idinstrumentos !== idinstrumentos));
            } catch (error) {
                console.error(error);
                alert('Erro ao excluir o instrumento.');
            }
        }
    };

    const indexUltimoItem = paginaAtual * intensPorPagina;
    const indexPrimeiroItem = indexUltimoItem - intensPorPagina;
    const itensAtuais = instrumentos.slice(indexPrimeiroItem, indexUltimoItem);
    const totalPaginas = Math.ceil(instrumentos.length / intensPorPagina);

    if (loading) return <p>Carregando inventário...</p>
    if (erro) return <p style={{
        color: 'red',
        fontWeight: 'bold'
    }}>{erro}</p>

return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
                
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Inventário de Instrumentos</h2>
                    <Link to="/novo">
                        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center shadow-sm">
                            + Adicionar Novo
                        </button>
                    </Link>
                </div>

                {/* Tabela */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wider">
                                <th className="px-6 py-4 font-semibold">ID</th>
                                <th className="px-6 py-4 font-semibold">Tipo</th>
                                <th className="px-6 py-4 font-semibold">Marca/Modelo</th>
                                <th className="px-6 py-4 font-semibold text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {itensAtuais.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500 italic">
                                        Nenhum instrumento cadastrado.
                                    </td>
                                </tr>
                            ) : (
                                itensAtuais.map((inst) => (
                                    <tr key={inst.idinstrumentos} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-gray-700 font-medium">#{inst.idinstrumentos}</td>
                                        <td className="px-6 py-4 text-gray-600">{inst.tipo}</td>
                                        <td className="px-6 py-4 text-gray-600 font-semibold">{inst.marca} <span className="font-normal text-gray-400">{inst.modelo}</span></td>
                                        <td className="px-6 py-4 flex justify-center gap-2">
                                            <Link to={`/detalhes/${inst.idinstrumentos}`} className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1 rounded text-sm font-medium transition">
                                                Ver
                                            </Link>
                                            <Link to={`/editar/${inst.idinstrumentos}`} className="bg-amber-50 text-amber-600 hover:bg-amber-100 px-3 py-1 rounded text-sm font-medium transition">
                                                Editar
                                            </Link>
                                            <button 
                                                onClick={() => deletarInstrumento(inst.idinstrumentos)}
                                                className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1 rounded text-sm font-medium transition"
                                            >
                                                Excluir
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Paginação */}
                {totalPaginas > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-8">
                        <button 
                            disabled={paginaAtual === 1}
                            onClick={() => setPaginaAtual(paginaAtual - 1)}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            Anterior
                        </button>
                        <span className="text-gray-600 font-medium">Página {paginaAtual} de {totalPaginas}</span>
                        <button
                            disabled={paginaAtual === totalPaginas}
                            onClick={() => setPaginaAtual(paginaAtual + 1)}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            Próxima
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}