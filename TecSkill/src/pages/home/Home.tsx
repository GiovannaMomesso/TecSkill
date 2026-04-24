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
            O novo ensino pode assustar, mas a TecSkill facilita tudo. A gente descomplica sua rotina e te ajuda a dominar o curso técnico sem estresse.          </p>
          <button className="btn-primary">Saiba mais</button>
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
          <button className="btn-outline">Ver Eventos</button>
        </div>
      </section>
    </>
  );
};

export default Home;