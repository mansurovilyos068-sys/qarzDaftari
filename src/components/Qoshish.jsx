import { useState, useEffect } from "react";

function Qoshish() {
  const [data, setData] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [prod, setProd] = useState("");

  const API_URL = "https://bd25dbd6fc94ef7e.mokky.dev/qarz-daftar";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Xatolik yuz berdi:", err));
  }, []);

  function addProduct(e) {
    e.preventDefault();

    if (!name.trim() || !prod.trim() || !price.trim()) {
      alert("Barcha maydonlarni to'ldiring!");
      return;
    }

    if (!window.confirm("Mahsulot qo'shilsinmi?")) {
      return;
    }

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        price: Number(price),
        product: prod,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Serverda xatolik!");
        return res.json();
      })
      .then((newItem) => {
        setData((prev) => [...prev, newItem]);
        setName("");
        setPrice("");
        setProd("");
        alert("Muvaffaqiyatli qo'shildi!");
      })
      .catch((err) => alert("Xato yuz berdi: " + err.message));
  }

  return (
    <div>
      <h1>Qarz Qo'shish</h1>

      <form onSubmit={addProduct}>
        <div className="formInp">
          <input
            className="i"
            value={name}
            type="text"
            placeholder="Ism Familya"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="i"
            value={price}
            type="number"
            placeholder="Qarzi (so'mda)"
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            className="i"
            value={prod}
            type="text"
            placeholder="Mahsuloti"
            onChange={(e) => setProd(e.target.value)}
          />
        </div>
        <div className="btns">
          <button type="submit" className="edit2">Qo'shish</button>
          <button type="button" className="delete2" onClick={() => {
            setName("");
            setPrice("");
            setProd("");
          }}>
            Tozalash
          </button>
        </div>
      </form>
    </div>
  );
}

export default Qoshish;