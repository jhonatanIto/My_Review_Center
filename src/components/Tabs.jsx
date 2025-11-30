export default function Tabs(props) {
  const { cards } = props;
  const tabs = ["All", "Movies", "series", "Anime/Manga", "Games"];
  return (
    <nav>
      {tabs.map((tab, tabIndex) => {
        const numbOfCards =
          tab === "All" ? cards.length : tab === "Movies" ? 0 : 1;
      })}
    </nav>
  );
}
