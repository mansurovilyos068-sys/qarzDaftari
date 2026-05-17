import { useEffect, useState } from "react";

function Home() {
  const [data, setData] = useState([]);
  const [modal, setModal] = useState(false);
  const [current, setCurrent] = useState({}); 
  const [search, setSearch] = useState(""); 

  const API = "https://bd25dbd6fc94ef7e.mokky.dev/qarz-daftar";

  const getData = () => fetch(API).then(r => r.json()).then(setData);

  useEffect(() => { getData() }, []);

  function deleteItem(id) {
    if (confirm("O'chirilsinmi?")) {
      fetch(`${API}/${id}`, { method: "DELETE" }).then(() => 
        setData(data.filter(item => item.id !== id))
      );
    }
  }

  // TAHRIRLASH FUNKSIYASI (YANGILANDI)
  function saveEdit() {
    if (!current.name || !current.price || !current.product) {
      alert("Barcha maydonlarni to'ldiring!");
      return;
    }

    fetch(`${API}/${current.id}`, {
      method: "PATCH", // PUT o'rniga PATCH xavfsizroq va yaxshi ishlaydi
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: current.name,
        price: Number(current.price),
        product: current.product // Agar serverda kalit nomi 'prod' bo'lsa, bu yerga 'prod: current.product' deb yozing
      }),
    })
    .then((res) => {
      if (!res.ok) throw new Error("Xatolik yuz berdi");
      return res.json();
    })
    .then(() => { 
      getData(); 
      setModal(false); 
    })
    .catch(err => alert("Serverga saqlashda xato!"));
  }

  const filteredData = data.filter(item => 
    item.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="sa">
        <h1>Asosiy</h1>
        <input 
          className="search" 
          type="text" 
          placeholder="Qidiruv..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredData.map(item => (
        <div className="qarzdor" key={item.id}>
          <div className="namee">
            <h2>{item.name}</h2>
            <h3>{item.price} so'm</h3>
            <p>{item.product || item.prod}</p> {/* Ikkala ehtimoliy kalit nomi uchun */}
          </div>
          <div className="btns">
            {/* Modal ochilganda obyekt nusxasini yaratamiz, product kalitini tekshirib olamiz */}
            <button onClick={() => { 
              setCurrent({
                ...item,
                product: item.product || item.prod // product yoki prod ekanligini aniqlashtirish
              }); 
              setModal(true); 
            }} className="edit">✏️</button>
            <button onClick={() => deleteItem(item.id)} className="delete">🗑️</button>
          </div>
        </div>
      ))}

      {modal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Tahrirlash</h2>
            <input value={current.name || ''} onChange={e => setCurrent({...current, name: e.target.value})} placeholder="Ism" />
            <input value={current.price || ''} onChange={e => setCurrent({...current, price: e.target.value})} type="number" placeholder="Narxi" />
            <input value={current.product || ''} onChange={e => setCurrent({...current, product: e.target.value})} placeholder="Mahsulot" />
            
            <div className="modal-actions">
              <button className="btn-save" onClick={saveEdit}>Saqlash</button>
              <button className="btn-close" onClick={() => setModal(false)}>Yopish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;