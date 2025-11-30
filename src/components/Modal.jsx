import { useEffect } from "react";
import Rate from "./Rate";

export function Modal(props) {
  const {
    selecType,
    setSelecType,
    cards,
    handleSavedData,
    setRate,
    rate,
    setDescription,
    description,
    modalState,
    setModalState,
    setCards,
    cardId,
    setCardId,
    title,
    setTitle,
    imgAdress,
    setImgAdress,
  } = props;

  function enterTitle(e) {
    if (e.key === "Enter" && e.target.value !== "") {
      setTitle(e.target.value);
      e.target.value = "";
    }
  }
  function enterImg(e) {
    if (e.key === "Enter") {
      setImgAdress(e.target.value);
      e.target.value = "";
    }
  }
  function enterDescription(e) {
    setDescription(e.target.value);
  }
  function enterType(e) {
    setSelecType(e.target.value);
  }

  function clearInputs() {
    setTitle("Title");
    setImgAdress(
      "https://i0.wp.com/thehill.com/wp-content/uploads/sites/2/2022/05/e92ed228a6924420a8963bdc6c9ddef1.jpg?w=2000&ssl=1"
    );
  }

  function escM(e) {
    if (e.key === "Escape") {
      clearInputs();
      setModalState("none");
      setRate(0);
      console.log("cliquei");
    }
  }

  return (
    <div className="modalBody" style={{ display: modalState }}>
      <div className="modalContainer">
        <div>
          <img
            onClick={() => {
              clearInputs();
              setModalState("none");
              setRate(0);
            }}
            className="back cursor-pointer"
            src="src/img/arrow.png"
            alt=""
          />
        </div>

        <header className="modalHeader">{title}</header>
        <input
          placeholder="Title here"
          onKeyDown={enterTitle}
          className="modalInput"
          type="text"
        />

        <select onChange={enterType} className="selecM" name="type">
          <option value="Movie">Movie</option>
          <option value="Series">Series</option>
          <option value="Anime/Manga">Anime/Manga</option>
          <option value="Games">Game</option>
        </select>

        <div className="modalContentBox">
          <div className="flex flex-col justify-center items-center">
            <Rate value={rate} rate={rate} setRate={setRate} />
            <textarea
              placeholder="Review"
              onChange={enterDescription}
              className="modalDescription shadow-2xl"
            ></textarea>
          </div>
          <div className="flex flex-col justify-around">
            <input
              onKeyDown={enterImg}
              placeholder="Image URL here"
              className="modalInput"
              type="text"
            />
            <div className="modalImgBox">
              <img className="modalImg shadow-2xl" src={imgAdress} />
            </div>
          </div>
        </div>
        <div className="modalSaveBox">
          <div
            onClick={() => {
              if (title !== "" && title !== "Title") {
                let newCard = {
                  title: title,
                  image: imgAdress,
                  id: cardId,
                  description: description,
                  rate: rate,
                  type: selecType,
                };
                setCards((prev) => {
                  const newCards = [...prev, newCard];
                  handleSavedData(newCards);
                  return newCards;
                });
                setModalState("none");
                setCardId((prev) => prev + 1);
                setRate(0);
              } else {
                alert("You need to insert a title and image");
              }
            }}
            className="modalSave "
          >
            save
          </div>
        </div>
      </div>
    </div>
  );
}
