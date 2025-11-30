import Tabs from "./Tabs";

function Header(props) {
  const { cards, setSelectedTab } = props;

  return (
    <div>
      <h1 className="justify-center text-sky-50 text-4xl flex p-9 bg-zinc-800">
        My Review Center
      </h1>
      <Tabs setSelectedTab={setSelectedTab} cards={cards} />
    </div>
  );
}

export default Header;
