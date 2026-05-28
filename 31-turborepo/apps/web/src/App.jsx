import Button from '@repo/ui/button';
import Card from '@repo/ui/card';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: '-apple-system, sans-serif' }}>
      <h1>Monorepo Web App</h1>
      <Card title="Shared Component">
        <Button>Click me</Button>
      </Card>
    </div>
  );
}
export default App;
