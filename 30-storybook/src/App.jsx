import Button from './components/Button';
import Card from './components/Card';
import Input from './components/Input';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: '-apple-system, sans-serif' }}>
      <h1>Component Demo</h1>
      <Card title="Buttons">
        <Button variant="primary">Primary</Button>{' '}
        <Button variant="secondary">Secondary</Button>{' '}
        <Button variant="danger">Danger</Button>
      </Card>
      <Card title="Inputs">
        <Input label="Name" placeholder="Your name" />
        <Input label="Email" placeholder="Your email" error="Required" />
        <Input label="Password" placeholder="Password" helperText="8+ characters" />
      </Card>
    </div>
  );
}
export default App;
