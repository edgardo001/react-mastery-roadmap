import Button from '../components/Button';
export default {
  title: 'UI/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export const Primary = { args: { variant: 'primary', children: 'Click me' } };
export const Secondary = { args: { variant: 'secondary', children: 'Cancel' } };
export const Danger = { args: { variant: 'danger', children: 'Delete' } };
export const Small = { args: { size: 'sm', children: 'Small' } };
export const Medium = { args: { size: 'md', children: 'Medium' } };
export const Large = { args: { size: 'lg', children: 'Large' } };
export const Disabled = { args: { disabled: true, children: 'Disabled' } };
export const Loading = { args: { loading: true, children: 'Saving' } };
export const WithIcon = { args: { children: '⭐ Star', variant: 'primary' } };
