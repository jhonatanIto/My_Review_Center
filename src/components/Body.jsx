import Card from "./Card";

function Body(props) {
  const {
    selectedTab,
    setSelecType,
    rate,
    setRate,
    setEditModal,
    setEditDescription,
    setModalState,
    cards,
    title,
    setTitle,
    imgAdress,
    setImgAdress,
    editModal,
    setEditState,
    setCurrentCard,
    currentCard,
    setEditTitle,
    setEditImgAdress,
  } = props;

  return (
    <div className=" flex-col items-center flex text-shadow-slate-900 bg-zinc-700  min-h-screen">
      <button
        onClick={() => {
          setTitle("Title");
          setImgAdress(
            "https://i0.wp.com/thehill.com/wp-content/uploads/sites/2/2022/05/e92ed228a6924420a8963bdc6c9ddef1.jpg?w=2000&ssl=1"
          );
          setModalState("flex");
        }}
        className="cursor-pointer bg-zinc-300 w-20 p-1 flex justify-center rounded-2xl mt-4 be-button"
      >
        <img style={{ width: "20px" }} src="src/img/plus-3107.png" />
      </button>
      <div className="flex justify-center flex-wrap w-[90%] mt-5 rounded-2xl min-h-90">
        <Card {...props} />
      </div>
    </div>
  );
}

export default Body;
