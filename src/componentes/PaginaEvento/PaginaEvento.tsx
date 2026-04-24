import { useParams, Link } from "react-router-dom";
import { infoEventos } from "../../data/EventosData";
import "../../App.css";

const PaginaEvento = () => {
    const { id } = useParams<{ id: string }>();
    const evento = id ? infoEventos[id] : null;

    if (!evento) {
        return (
            <div className="content-wrapper">
                <div className="glass-section">
                    <h2>Evento não encontrado</h2>
                    <Link to="/eventos" className="back-link">← Voltar</Link>
                </div>
            </div>
        );
    }

    // Função para formatar a descrição do Interclasses em tópicos
    const renderDescricao = () => {
        if (id === "interclasses") {
            return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <p style={{ lineHeight: '1.6', color: 'rgba(255,255,255,0.9)' }}>
                        O torneio interclasse é o momento em que a rotina de estudos dá lugar à adrenalina.
                        O funcionamento baseia-se no sistema de <strong>mata-mata</strong>: perdeu, está fora!
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ borderLeft: '3px solid #e63946', paddingLeft: '15px' }}>
                            <h4 style={{ color: '#fff', marginBottom: '5px' }}>🏐 Vôlei</h4>
                            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)' }}>Foco em coordenação, sincronia e trabalho coletivo sem contato físico direto.</p>
                        </div>

                        <div style={{ borderLeft: '3px solid #e63946', paddingLeft: '15px' }}>
                            <h4 style={{ color: '#fff', marginBottom: '5px' }}>⚽ Futsal</h4>
                            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)' }}>A modalidade mais vibrante. Exige velocidade de raciocínio e explosão física.</p>
                        </div>

                        <div style={{ borderLeft: '3px solid #e63946', paddingLeft: '15px' }}>
                            <h4 style={{ color: '#fff', marginBottom: '5px' }}>🔥 Queimada</h4>
                            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)' }}>Estratégia pura e reflexos apurados. Inclusivo e extremamente dinâmico.</p>
                        </div>
                    </div>
                </div>
            );
        }

        // Para os outros eventos, exibe o texto normal
        return (
            <p style={{ lineHeight: '1.6', color: 'rgba(255,255,255,0.8)', whiteSpace: 'pre-line' }}>
                {evento.desc}
            </p>
        );
    };

    return (
        <div className="content-wrapper">
            <Link to="/eventos" className="back-link" style={{ marginBottom: '20px', display: 'inline-block', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>
                ← Voltar para Agenda
            </Link>

            <section className="glass-section" style={{
                display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                gap: '15px', borderLeft: '5px solid #e63946', padding: '30px'
            }}>

                <span className="badge">Evento</span>
                <h1 style={{ fontSize: '2.2rem', margin: '5px 0', color: '#fff' }}>{evento.titulo}</h1>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
                    <span style={{ color: '#e63946', fontSize: '0.8rem', fontWeight: 'bold' }}>📅 {evento.data.toUpperCase()}</span>
                    <span style={{ color: '#e63946', fontSize: '0.8rem', fontWeight: 'bold' }}>📍 {evento.local.toUpperCase()}</span>
                </div>

                <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', margin: '10px 0' }}></div>

                <div className="event-content" style={{ width: '100%' }}>
                    <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem' }}>Informações Detalhadas</h3>
                    {renderDescricao()}
                </div>

            </section>
        </div>
    );
};

export default PaginaEvento;