import { useState } from "react";
import Rate from "./Rate";

export default function EditModal(props) {
  const {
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

        <div
          className="modalSave"
          onClick={() => {
            if (editModal === "none") {
              setEditModal("flex");
              setTextBox(false);
            } else {
              setEditModal("none");
              setTextBox(true);

              setCards((prev) => {
                const newCards = prev.map((c) =>
                  c.id === currentCard
                    ? {
                        ...c,
                        title: editTitle,
                        image: editImgAdress,
                        description: editDescription,
                        rate: rate,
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
  );
}
