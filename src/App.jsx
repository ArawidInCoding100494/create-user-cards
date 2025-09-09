import { useState } from "react";
import "./App.scss";
import Footer from "./components/Footer/Footer";
import FormList from "./components/FormList/FormList";
import Header from "./components/Header/Header";
import CardList from "./components/CardList/CardList";

function App() {


  const [showForm, setShowForm] = useState(false);



  const closeModal = (e) => {
    if (e.target.className === "formList") setShowForm(false);
  };


  
  const handelclick = (e) => {
    if (e.key === "Escape") setShowForm(false);
    if (e.key === " " || e.code === "Space") setShowForm(true);
  };



  const [users, setUsers] = useState([]);


  const getValue = (user) => {
    setUsers((prev) => {
      return [...prev, user]
    })
    setShowForm(false)
  }


  const handelDelet = (id) => {
    setUsers((prev)=> {
      return prev.filter((user) => {
        return user.id !== id
      })
    })
  }


  return (
    <div
      className="app"
      onKeyDown={handelclick}
      onClick={closeModal}
      tabIndex={0}
    >
      <Header usersLength={users.length} />
      <main className="container">
        {showForm && <FormList getValue={getValue}/>}

        <CardList users={users} handelDelet={handelDelet} />

        <button className="openForm btn" onClick={() => setShowForm(true)}>
          open form
        </button>
      </main>
      <Footer />
    </div>
  );
}

export default App;
