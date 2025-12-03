import './App.css';
import Card from './components/Card';
import Counter from './components/Counter';


function App() {

const posts = [
  { id: 1, title: 'Noticia 1', subtile: 'Bernard Klappe, representante del Reino de los Países Bajos, se reunió con el titular del Senae, Sandro Castillo.', color: 'blue' },
  { id: 2, title: 'Noticia 2', subtile: 'Aduana ajustará su sistema para hacer controles desde el 28 de octubre. Tagsa también fue notificada.', color: 'red' },
  { id: 3, title: 'Noticia 3', subtile: 'Entre los dispositivos se encontraban los modelos más recientes: iPhone 17 Pro Max.', color: 'orange' },
  { id: 4, title: 'Noticia 4', subtile: 'El consejo estuvo inhabilitado desde el 2015 y ahora se busca, con el sector privado, actualizar reformas normativas y optimizar los procesos aduaneros.', color: 'green' },
 
];

  return (
    <>
      <h1>Noticias de Aduana</h1>
      <Counter />
      {posts.map((post) => (
        <Card
          key={post.id}
          title={post.title}
          subtitle={post.subtile}
          color={post.color}
        />
      ))}
    </>
  );
}

export default App;