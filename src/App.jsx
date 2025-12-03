import './App.css';
import Card from './components/Card';
import Counter from './components/Counter';


function App() {

const posts = [
  { id: 1, title: 'Noticia 1', subtile: 'Subtítulo de la noticia 1', color: 'blue' },
  { id: 2, title: 'Noticia 2', subtile: 'Subtítulo de la noticia 2', color: 'red' },
  { id: 3, title: 'Noticia 3', subtile: 'Subtítulo de la noticia 3', color: 'orange' },
  { id: 4, title: 'Noticia 4', subtile: 'Subtítulo de la noticia 4', color: 'green' },
 
];

  return (
    <>
      <h1>Noticias del día</h1>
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