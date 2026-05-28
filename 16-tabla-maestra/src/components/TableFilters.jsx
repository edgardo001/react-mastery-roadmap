export default function TableFilters({ role, status, onRoleChange, onStatusChange }) {
  return (
    <div className="filters">
      <label>Rol:</label>
      <select value={role} onChange={e => onRoleChange(e.target.value)}>
        <option value="">Todos</option>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </select>
      <label>Estado:</label>
      <select value={status} onChange={e => onStatusChange(e.target.value)}>
        <option value="">Todos</option>
        <option value="active">Activo</option>
        <option value="inactive">Inactivo</option>
      </select>
    </div>
  );
}
