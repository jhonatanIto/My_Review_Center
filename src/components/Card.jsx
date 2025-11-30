import Foto1 from "../img/spiderman2.jpg";
import Rate from "./Rate";
function Card(props) {
  const {
    selectedTab,
    setSelecType,
    rate,
    setRate,
    setEditDescription,
    cards,
    setImgAdress,
    setEditState,
    setCurrentCard,
    setEditTitle,
    setEditImgAdress,
  } = props;

  function findCard(id) {
    const card = cards.find((c) => c.id === id);
    return card;
  }

  const filterCards =
    selectedTab === "All"
      ? cards
      : selectedTab === "Movies"
      ? cards.filter((card) => card.type === "Movie")
      : selectedTab === "Series"
      ? cards.filter((card) => card.type === "Series")
      : selectedTab === "Games"
      ? cards.filter((card) => card.type === "Game")
      : cards.filter((card) => card.type === "Anime/Manga");

  return (
    <>
      {filterCards.map((card, cardIndex) => {
        return (
          <div
            key={cardIndex}
            className="flex flex-col items-center shadow-md m-5 w-79 h-135 rounded-2xl bg-zinc-300"
          >
            <div className="font-normal m-2 p-1 rounded-2xl text-2xl">
              {card.title}
            </div>
            <img
              className="cardImg shadow-xl rounded-2xl w-72"
              src={card.image}
            />
            <Rate disabled rate={rate} setRate={setRate} value={card.rate} />
            <button
              id={card.id}
              onClick={(e) => {
                const currCard = findCard(card.id);
                setEditDescription(currCard.description);
                setImgAdress(card.image);
                setEditState("flex");
                setCurrentCard(Number(e.target.id));
                setEditTitle(currCard.title);
                setEditImgAdress(currCard.image);
                setRate(currCard.rate);
                setSelecType(currCard.type);
              }}
              className="cursor-pointer text-white bg-zinc-800 rounded-2xl w-20 p-0.5 mt-2"
            >
              VIEW
            </button>
          </div>
        );
      })}
    </>
  );
}

export default Card;
