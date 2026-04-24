import { Link } from 'react-router-dom'; // Importação necessária para o link funcionar
import '../../App.css';
import './Eventos.css';

const Eventos = () => {
    const listaEventos = [
        { nome: "Hackathon TecSkill 2026", data: "25 de Abril", local: "Laboratório 04" },
        { nome: "Semana Paulo Freire", data: "12 de Maio", local: "Auditório Principal" },
        { nome: "Game JAM", data: "05 de Junho", local: "Online/Presencial" },
        { nome: "Interclasses", data: "20 de Junho", local: "Quadra Poliesportiva" }
    ];

    return (
        <div className="glass-section eventos-container">
            <span className="badge">Agenda</span>
            <h2>Próximos Eventos</h2>
            <p>A ETEC promove eventos anuais como a Semana Paulo Freire, o Interclasse e o Hackathon para enriquecer a formação dos alunos. Enquanto a primeira foca em pesquisa e pensamento crítico, o Interclasse promove a integração esportiva e o Hackathon estimula a inovação tecnológica. Juntos, esses eventos desenvolvem competências essenciais como colaboração e resolução de problemas, preparando os estudantes para desafios práticos além da teoria.</p>

            <div className="eventos-list">
                {listaEventos.map((evento, index) => {
                    // Criamos o ID da mesma forma que fizemos nas matérias
                    const eventoId = evento.nome
                        .toLowerCase()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .replace(/\s+/g, '-');

                    return (
                        <div key={index} className="event-card">
                            <div className="event-info">
                                <h4>{evento.nome}</h4>
                                <small>{evento.data} • {evento.local}</small>
                            </div>
                            
                            {/* Trocamos o <button> por <Link> */}
                            <Link 
                                to={`/evento/${eventoId}`} 
                                className="btn-outline btn-saiba"
                                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                Saiba+
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Eventos;