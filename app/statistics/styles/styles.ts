// Common styles for the statistics components
export const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  backLink: {
    display: 'inline-flex' as 'inline-flex',
    alignItems: 'center' as 'center',
    gap: '8px',
    color: '#007bff',
    textDecoration: 'none' as 'none',
    fontSize: '14px',
    fontWeight: '500'
  },
  heading: {
    marginBottom: '30px',
    color: '#333'
  },
  errorContainer: {
    backgroundColor: '#fee',
    border: '1px solid #fcc',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px',
    color: '#c33'
  },
  gridContainer: {
    display: 'grid' as 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginBottom: '30px'
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px'
  },
  cardHeading: {
    marginBottom: '15px',
    color: '#555'
  },
  formGroup: {
    marginBottom: '15px'
  },
  label: {
    display: 'block' as 'block',
    marginBottom: '5px',
    fontWeight: 'bold'
  },
  select: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd'
  },
  input: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd'
  },
  infoBox: {
    backgroundColor: '#e8f5e8',
    padding: '10px',
    borderRadius: '4px',
    fontSize: '14px'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  disabledButton: {
    opacity: 0.6,
    cursor: 'not-allowed'
  },
  smallButton: {
    padding: '5px 10px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  },
  chartContainer: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #ddd'
  },
  chartMetadata: {
    backgroundColor: '#f8f9fa',
    padding: '15px',
    borderRadius: '4px',
    marginBottom: '20px',
    display: 'grid' as 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '10px'
  },
  chartVisualization: {
    minHeight: '400px',
    backgroundColor: '#fafafa',
    border: '1px solid #eee',
    borderRadius: '4px',
    padding: '20px',
    position: 'relative' as 'relative'
  },
  chartTitle: {
    margin: '0 0 20px 0',
    textAlign: 'center' as 'center'
  },
  chartHeight: {
    height: '400px',
    width: '100%'
  },
  dataSummary: {
    marginTop: '20px',
    padding: '10px',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px',
    fontSize: '14px',
    color: '#666'
  },
  noDataMessage: {
    display: 'flex' as 'flex',
    alignItems: 'center' as 'center',
    justifyContent: 'center' as 'center',
    height: '400px',
    color: '#666',
    fontSize: '18px'
  },
  statusBadge: (isActive: boolean) => ({
    marginLeft: '10px',
    padding: '2px 8px',
    borderRadius: '12px',
    backgroundColor: isActive ? '#d4edda' : '#f8d7da',
    color: isActive ? '#155724' : '#721c24',
    fontSize: '12px'
  }),
  connectionBadge: (isConnected: boolean) => ({
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    backgroundColor: isConnected ? '#d4edda' : '#f8d7da',
    color: isConnected ? '#155724' : '#721c24'
  })
};
