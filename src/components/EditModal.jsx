import { useEffect, useState } from "react";
import Rate from "./Rate";

export default function EditModal(props) {
  const {
    setModalState,
    selecType,
    setSelecType,
    handleSavedData,
    setRate,
    rate,
    setEditDescription,
    editDescription,
    setCards,
    cards,
    editState,
    editTitle,
    setEditTitle,
    setEditImgAdress,
    editImgAdress,
    setEditState,
    currentCard,
    setEditModal,
    editModal,
  } = props;

  const [typeClass, setTypeClass] = useState("selecType");
  const [textBox, setTextBox] = useState(true);
  function enterTitle(e) {
    if (e.key === "Enter" && e.target.value !== "") {
      setEditTitle(e.target.value);
      e.target.value = "";
    }
  }
  function enterImg(e) {
    if (e.key === "Enter") {
      setEditImgAdress(e.target.value);
      e.target.value = "";
    }
  }
  function enterDescription(e) {
    setEditDescription(e.target.value);
  }
  function enterType(e) {
    setSelecType(e.target.value);
  }

  useEffect(() => {
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
    };
  }, []);

  function esc(e) {
    if (e.key === "Escape") {
      setEditState("none");
      setEditModal("none");
      setTextBox(true);
      setTypeClass("selecType");
      setModalState("none");
      setRate(0);
    }
  }

  return (
    <div className="modalBody" style={{ display: editState }}>
      <div className="modalContainer">
        <div>
          <img
            onClick={() => {
              setEditState("none");
              setEditModal("none");
              setTextBox(true);
              setRate(0);
              setTypeClass("selecType");
            }}
            className="back cursor-pointer"
            src="src/img/arrow.png"
            alt=""
          />
        </div>
        <header className="modalHeader">{editTitle}</header>
        <input
          style={{ display: editModal }}
          placeholder="Title here"
          onKeyDown={enterTitle}
          className="modalInput"
          type="text"
        />
        <select
          value={selecType}
          disabled={textBox}
          onChange={enterType}
          className={typeClass}
          name="type"
        >
          <option value="Movie">Movie</option>
          <option value="Series">Series</option>
          <option value="Anime/Manga">Anime/Manga</option>
          <option value="Game">Game</option>
        </select>

        <div className="modalContentBox">
          <div className="flex flex-col justify-center items-center">
            <Rate
              disabled={textBox}
              rate={rate}
              setRate={setRate}
              value={rate}
            />

            <textarea
              disabled={textBox}
              onChange={enterDescription}
              value={editDescription}
              className="modalDescription shadow-2xl"
            ></textarea>
          </div>
          <div className="flex flex-col justify-around">
            <input
              style={{ display: editModal }}
              onKeyDown={enterImg}
              placeholder="Image URL here"
              className="modalInput"
              type="text"
            />
            <div className="modalImgBox">
              <img className="modalImg shadow-2xl" src={editImgAdress} />
            </div>
          </div>
        </div>

        <div className="modalSaveBox">
          <div
            className="modalSave"
            onClick={() => {
              if (editModal === "none") {
                setEditModal("flex");
                setTextBox(false);
                setTypeClass("selecTypeEdit");
              } else {
                setEditModal("none");
                setTextBox(true);
                setTypeClass("selecType");
                setCards((prev) => {
                  const newCards = prev.map((c) =>
                    c.id === currentCard
                      ? {
                          ...c,
                          title: editTitle,
                          image: editImgAdress,
                          description: editDescription,
                          rate: rate,
                          type: selecType,
                        }
                      : c
                  );
                  handleSavedData(newCards);
                  return newCards;
                });
                setEditState("none");
              }
            }}
          >
            {editModal === "flex" ? "save" : "Edit"}
          </div>
          <div
            onClick={() => {
              const newCards = cards.filter((card) => card.id !== currentCard);
              setCards(newCards);
              handleSavedData(newCards);
              setEditState("none");
              setRate(0);
            }}
            style={{ display: editModal }}
            className="delButt   "
          >
            delete
          </div>
        </div>
      </div>
    </div>
  );
}
