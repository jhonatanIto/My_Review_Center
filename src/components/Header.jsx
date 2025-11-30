import Tabs from "./Tabs";

function Header(props) {
  const { cards } = props;

  return (
    <div className="justify-center text-sky-50 text-4xl flex p-9 bg-zinc-800">
      <h1>My Review Center</h1>
      <Tabs cards={cards} />
    </div>
  );
}

export default Header;
