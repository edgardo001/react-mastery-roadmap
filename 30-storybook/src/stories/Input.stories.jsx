import Input from '../components/Input';
export default { title: 'UI/Input', component: Input };
export const Default = { args: { placeholder: 'Type something...' } };
export const WithLabel = { args: { label: 'Username', placeholder: 'Enter username' } };
export const WithError = { args: { label: 'Email', placeholder: 'Enter email', error: 'Invalid email address' } };
export const WithHelperText = { args: { label: 'Password', placeholder: 'Enter password', helperText: 'Min 8 characters' } };
