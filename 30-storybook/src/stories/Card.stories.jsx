import Card from '../components/Card';
export default { title: 'UI/Card', component: Card };
export const Default = { args: { children: 'This is a simple card with no title or footer.' } };
export const WithFooter = { args: { children: 'Card body content here.', footer: 'Card footer' } };
export const WithCustomTitle = { args: { title: 'Custom Title', children: 'Content with a custom title.' } };
