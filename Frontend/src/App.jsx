import { useState } from 'react'

import './App.css'

function App() {
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const validateNumber = () => {
    if (number.trim() === "") {
      setError("Input angka tidak boleh kosong")
      return false
    }

    if (!/^\d+$/.test(number)) {
      setError("Input harus angka bulat positif")
      return false
    }

    const value = Number(number)

    if (!Number.isSafeInteger(value)) {
      setError("Angka terlalu besar")
      return false
    }

    setError("")
    return true
  }

  const handleGenerate = async (type) => {
    if (!validateNumber()) {
      setResult([])
      setMessage("")

      return;
    }

    setLoading(true)
    setError("")
    setResult([])
    setMessage("")

    try {
      const res = await fetch(
        `http://localhost:3000/api/${type}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            number: number
          })
        }
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message);
        
      }

      setResult(data.data)
      setMessage(`Berhasil menghasilkan ${type}`)
    } catch (error) {
      setError(error.message || "Terjadi kesalahan")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="form">
        <input type="text" placeholder="Input Angka" value={number} 
         onChange={(e) => {
          setNumber(e.target.value);
          setError("");
          setResult([]);
          setMessage("")
         }}  
        />
      </div>

      {error && <p>{error}</p>}

      <div className="button-group">
        <button onClick={() => handleGenerate("segitiga")} disabled={loading}>Generate Segitiga</button>
        <button onClick={() => handleGenerate("ganjil")} disabled={loading}>Generate Bilangan Ganjil</button>
        <button onClick={() => handleGenerate("prima")} disabled={loading}>Generate Bilangan Prima</button>
      </div>

      <div className='result'>
        <h2>Result: </h2>
        {loading && <p>Processing...</p>}
        {message && <p>{message}</p>}
        {result.length > 0 && (
          <div>
            {result.map((item, i) => (
              <div key={i}>{item}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
