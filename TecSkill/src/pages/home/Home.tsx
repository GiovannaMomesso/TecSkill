import './Home.css'; 
const Home = () => {
  return (
    <>
      <section className="glass-section">
        <div className="image-container">
          <img 
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600" 
            alt="Tech 1" 
          />
        </div>
        <div className="text-container">
          <span className="badge">Inovação</span>
          <h2>Potencialize seu aprendizado técnico</h2>
          <p>
            O TecSkill foi desenhado para ser o elo entre a teoria da sala de aula e a prática que o mercado exige.
          </p>
          <button className="btn-primary">Saiba mais</button>
        </div>
      </section>

      <section className="glass-section reverse">
        <div className="image-container">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" 
            alt="Tech 2" 
          />
        </div>
        <div className="text-container">
          <span className="badge">Comunidade</span>
          <h2>Conecte-se com o futuro</h2>
          <p>
            Participe de eventos, compartilhe projetos e construa um networking sólido desde o primeiro semestre.
          </p>
          <button className="btn-outline">Ver Eventos</button>
        </div>
      </section>
    </>
  );
};

export default Home;