const ViewToggle = ({ view, onChange }) => {
  return (
    <div className="view-toggle">
      <button
        className={`toggle-btn ${view === 'grid' ? 'active' : ''}`}
        onClick={() => onChange('grid')}
      >
        ▦ Grid
      </button>
      <button
        className={`toggle-btn ${view === 'list' ? 'active' : ''}`}
        onClick={() => onChange('list')}
      >
        ≡ Lista
      </button>
    </div>
  );
};

export default ViewToggle;
