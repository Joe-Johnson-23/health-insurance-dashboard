export default function DatasetSelector({ datasets, activeDataset, onChange }) {
  return (
    <div className="dataset-selector">
      <label htmlFor="dataset-select">Dataset:</label>
      <select 
        id="dataset-select"
        value={activeDataset} 
        onChange={(e) => onChange(e.target.value)}
      >
        {datasets.map(ds => (
          <option key={ds.id} value={ds.id}>
            {ds.label}
          </option>
        ))}
      </select>
    </div>
  );
}

