import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';

export default function Formulario() {
    const navigate = useNavigate();
    const { idinstrumentos } = useParams();

    const [formData, setFormData] = useState({
        tipo: '',
        marca: '',
        modelo: '',
        ano_fabricacao: '',
        estado_conservacao: 'Excelente',
        data_ultima_revisao: ''
    });

    useEffect(() => {
            if (idinstrumentos) {
                api.get(`/instrumentos/${idinstrumentos}`)
                    .then(response => {
                        const data = response.data;
                        setFormData({
                            tipo: data.tipo || '',
                            marca: data.marca || '',
                            modelo: data.modelo || '',
                            ano_fabricacao: data.ano_fabricacao || '',
                            estado_conservacao: data.estado_conservacao || 'Excelente',
                            data_ultima_revisao: data.data_ultima_revisao ? data.data_ultima_revisao.split('T')[0] : ''
                        });
                    })
                    .catch(err => alert("Erro ao carregar dados para edição."));
            }
        }, [idinstrumentos]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (idinstrumentos) {
                await api.put(`/instrumentos/${idinstrumentos}`, formData);
                alert("Instrumento atualizado com sucesso !!");
            } else {
                await api.post('/instrumentos', formData);
                alert("Instrumento cadastrado com sucesso !!");
            }
            navigate('/');
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar os dados. Verifique os campos.");
        }
    };

return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center border-b pb-4">
                    {idinstrumentos ? 'Editar Instrumento' : 'Novo Instrumento'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="block text-sm font-semibold text-gray-700">Tipo do Instrumento</label>
                        <input
                            type="text"
                            name="tipo"
                            className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                            placeholder="Ex: Violão, Piano, Bateria..."
                            value={formData.tipo}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700">Marca</label>
                            <input
                                type="text"
                                name="marca"
                                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                                value={formData.marca}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700">Modelo</label>
                            <input
                                type="text"
                                name="modelo"
                                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                                value={formData.modelo}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700">Ano de Fabricação</label>
                            <input
                                type="number"
                                name="ano_fabricacao"
                                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                                value={formData.ano_fabricacao}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700">Estado de Conservação</label>
                            <select
                                name="estado_conservacao"
                                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                                value={formData.estado_conservacao}
                                onChange={handleChange}
                            >
                                <option value="Novo">Novo</option>
                                <option value="Excelente">Excelente</option>
                                <option value="Bom">Bom</option>
                                <option value="Regular">Regular</option>
                                <option value="Ruim">Ruim</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700">Data da Última Revisão</label>
                        <input
                            type="date"
                            name="data_ultima_revisao"
                            className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 transition"
                            value={formData.data_ultima_revisao}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="flex flex-col gap-3 pt-4">
                        <button
                            type="submit"
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg shadow-indigo-200 transition-all transform hover:scale-[1.01]"
                        >
                            {idinstrumentos ? 'Atualizar Dados' : 'Cadastrar Instrumento'}
                        </button>
                        
                        <button 
                            type="button"
                            onClick={() => navigate('/')}
                            className="w-full py-2 text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-800 transition-colors duration-200"
                        >
                            Cancelar e Voltar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}