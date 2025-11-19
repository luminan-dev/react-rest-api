import { useEffect, useState } from "react";
import "./App.css";
import { ObjectList } from "./components/ObjectList";

function App() {
  const API_URL = "https://api.restful-api.dev/objects";
  const [objects, setObjects] = useState([]);
  const [singleObject, setSingleObject] = useState();

  const [form, setForm] = useState({
    name: "",
    year: "",
    cpu: "",
    color: "",
    "Hard disk size": "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createObject = async (e) => {
    e.preventDefault();
    if (!form.name) return alert("Iltimos nomni kriting");

    const body = {
      name: `${form.name}`,
      data: {
        year: form.year || null,
        CPU: form.cpu || null,
        color: form.color || null,
        "Hard disk size": form["Hard disk size"] || null,
      },
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const newObj = await res.json();

      setObjects([newObj, ...objects]);
      setForm({ name: "", year: "", cpu: "", color: "", "Hard disk size": "" });
    } catch (err) {
      console.error("POST xato:", err);
    }
  };

  useEffect(() => {
    try {
      const getAllObjects = async () => {
        const res = await fetch(API_URL);
        const data = await res.json();
        setObjects(data);
      };
      getAllObjects();
    } catch (error) {
      <h3>Ma'lumotlar ropilmadi</h3>;
    }
  }, []);

  const getSingleObject = (id) => {
    fetch(`${API_URL}/${id}`)
      .then((res) => res.json())
      .then((data) => setSingleObject(data));
  };

  const deleteObject = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    }).then(() => {
      setObjects(objects.filter((obj) => obj.id !== id));
      if (singleObject?.id === id) {
        setSingleObject(null);
      }
    });
  };

  const goBack = () => {
    setSingleObject(null);
  };
  return (
    <div className="px-5 py-10 bg-amber-200">
      <form onSubmit={createObject} className="mb-8 p-6 bg-white rounded-xl shadow-lg max-w-4xl">
        <h2 className="text-2xl mb-4">Yangi obyekt yaratish</h2>
        <div className="grid grid-cols-2 gap-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required className="border p-2 rounded" />
          <input name="year" value={form.year} onChange={handleChange} placeholder="Year" type="number" className="border p-2 rounded" />
          <input name="cpu" value={form.cpu} onChange={handleChange} placeholder="CPU model" className="border p-2 rounded" />
          <input name="color" value={form.color} onChange={handleChange} placeholder="Color" className="border p-2 rounded" />
          <input name="Hard disk size" value={form["Hard disk size"]} onChange={handleChange} placeholder="Hard disk size" className="border col-span-2 p-2 rounded" />
        </div>
        <button type="submit" className="mt-4 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Yaratish
        </button>
      </form>
      <ObjectList data={objects} singleObject={singleObject} func={getSingleObject} goBack={goBack} deleteObject={deleteObject} />
    </div>
  );
}

export default App;
