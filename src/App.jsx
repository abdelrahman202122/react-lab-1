import Card from './components/Card';
import { ITEMS } from './constants/index';

function App() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mt-8">
      {ITEMS.map((item) => (
        <Card key={item.id} {...item} />
      ))}
    </ul>
  );
}

export default App;
