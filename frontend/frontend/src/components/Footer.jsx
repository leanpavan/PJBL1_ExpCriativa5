export default function Footer() {
    return (
        <footer className="mt-auto py-8 bg-white border-t border-gray-200 shadow-inner">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Sistema de Inventário Musical
                </p>
                
                <div className="mt-2 flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-2 text-gray-500 text-sm italic">
                    <span className="font-medium text-gray-700">Leandro José da Silva Pavan</span>
                    <span className="hidden sm:inline text-gray-300">•</span>
                    <span>PJBL Experiência Criativa 5</span>
                </div>

            </div>
        </footer>
    );
}