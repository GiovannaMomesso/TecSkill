import { Link } from 'react-router-dom'; // Importação essencial
import './Home.css';
import Img1 from '../../assets/HomeImg4.png';
import Img2 from '../../assets/HomeImg3.jpg';

const Home = () => {
  return (
    <>
      <section className="glass-section">
        <div className="image-container">
          <img
            src={Img1}
            alt="Tech 1"
          />
        </div>
        <div className="text-container">
          <span className="badge">Inovação</span>
          <h2>Entrou na Etec e está perdido?</h2>
          <p>
            O novo ensino pode assustar, mas a TecSkill facilita tudo. A gente descomplica sua rotina e te ajuda a dominar o curso técnico sem estresse.          
          </p>
          {/* Botão que leva para a Base Técnica */}
          <Link to="/base-tecnica" className="btn-primary" style={{ textDecoration: 'none' }}>
            Saiba mais
          </Link>
        </div>
      </section>

      <section className="glass-section reverse">
        <div className="image-container">
          <img
            src={Img2}
            alt="Tech 2"
          />
        </div>
        <div className="text-container">
          <span className="badge">Comunidade</span>
          <h2>Matérias e eventos: a gente explica!</h2>
          <p>
            Não sofra com o conteúdo nem perca as datas importantes. Te ensinamos o que cai na prova e tudo o que rola nos eventos da Etec.
          </p>
          {/* Botão que leva para a página de Eventos */}
          <Link to="/eventos" className="btn-outline" style={{ textDecoration: 'none' }}>
            Ver Eventos
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;