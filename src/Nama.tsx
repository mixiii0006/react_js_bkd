import './App.css'


function Nama() {
  const nama = ['natasya', 'picu', 'cimit', 'tuna', 'mayo']

  return (
    <ul>
      {nama.map((n, i) => (
        <li key={i}>{n}</li>
      ))}
    </ul>
  )
}
export default Nama



