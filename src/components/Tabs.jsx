export default function Tabs(props) {
  const { cards, setSelectedTab } = props;
  const tabs = ["All", "Movies", "Series", "Anime/Manga", "Games"];
  return (
    <nav className="navBar">
      {tabs.map((tab, tabIndex) => {
        const numbOfCards =
          tab === "All"
            ? cards.length
            : tab === "Movies"
            ? cards.filter((val) => val.type === "Movie").length
            : tab === "Series"
            ? cards.filter((val) => val.type === "Series").length
            : tab === "Anime/Manga"
            ? cards.filter((val) => val.type === "Anime/Manga").length
            : cards.filter((val) => val.type === "Game").length;

        return (
          <button
            className="tabButt"
            onClick={() => {
              setSelectedTab(tab);
            }}
            key={tabIndex}
          >
            <h4>
              {tab} <span>({numbOfCards})</span>
            </h4>
          </button>
        );
      })}
    </nav>
  );
}
