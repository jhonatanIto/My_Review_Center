import "./App.css";
import Body from "./components/Body";
import Header from "./components/Header";
import { Modal } from "./components/Modal";
import { useEffect, useState } from "react";
import EditModal from "./components/EditModal";

function App() {
  const [cardId, setCardId] = useState(0);
  const [currentCard, setCurrentCard] = useState(0);
  const [modalState, setModalState] = useState("none");
  const [title, setTitle] = useState("Title");
  const [imgAdress, setImgAdress] = useState(
    "https://i0.wp.com/thehill.com/wp-content/uploads/sites/2/2022/05/e92ed228a6924420a8963bdc6c9ddef1.jpg?w=2000&ssl=1"
  );

  const [rate, setRate] = useState(0);
  const [description, setDescription] = useState("");

  const [editState, setEditState] = useState("none");
  const [editTitle, setEditTitle] = useState("");
  const [editImgAdress, setEditImgAdress] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editModal, setEditModal] = useState("none");
  const [cards, setCards] = useState([]);
  const [selecType, setSelecType] = useState("Movie");

  const [selectedTab, setSelectedTab] = useState("All");

  useEffect(() => {
    let saved = localStorage.getItem("reviewCards");
    try {
      const db = saved ? JSON.parse(saved) : [];
      setCards(db);

      const maxId = db.length > 0 ? Math.max(...db.map((c) => c.id)) : 0;
      setCardId(maxId + 1);
    } catch (e) {
      console.log("cannot read localStorage", e);
      setCards([]);
    }
  }, []);

  function handleSavedData(currCards) {
    localStorage.setItem("reviewCards", JSON.stringify(currCards));
  }

  return (
    <>
      <Header setSelectedTab={setSelectedTab} cards={cards} />
      <Body
        selectedTab={selectedTab}
        setSelecType={setSelecType}
        rate={rate}
        setRate={setRate}
        setEditDescription={setEditDescription}
        setImgAdress={setImgAdress}
        imgAdress={imgAdress}
        title={title}
        setTitle={setTitle}
        setCard={setCards}
        cards={cards}
        setModalState={setModalState}
        editModal={editModal}
        setEditModal={setEditModal}
        setEditState={setEditState}
        setCurrentCard={setCurrentCard}
        currentCard={currentCard}
        setEditTitle={setEditTitle}
        setEditImgAdress={setEditImgAdress}
      />
      <Modal
        setSelecType={setSelecType}
        selecType={selecType}
        handleSavedData={handleSavedData}
        setRate={setRate}
        rate={rate}
        setDescription={setDescription}
        description={description}
        setImgAdress={setImgAdress}
        imgAdress={imgAdress}
        title={title}
        setTitle={setTitle}
        cardId={cardId}
        setCardId={setCardId}
        editModal={editModal}
        cards={cards}
        setCards={setCards}
        setModalState={setModalState}
        modalState={modalState}
      />
      <EditModal
        setModalState={setModalState}
        setSelecType={setSelecType}
        selecType={selecType}
        handleSavedData={handleSavedData}
        setRate={setRate}
        rate={rate}
        editDescription={editDescription}
        setEditDescription={setEditDescription}
        setCards={setCards}
        editModal={editModal}
        setEditModal={setEditModal}
        currentCard={currentCard}
        setEditState={setEditState}
        editImgAdress={editImgAdress}
        setEditImgAdress={setEditImgAdress}
        setEditTitle={setEditTitle}
        editTitle={editTitle}
        cards={cards}
        editState={editState}
      />
    </>
  );
}

export default App;
