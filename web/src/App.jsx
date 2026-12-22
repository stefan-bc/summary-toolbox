import Home from "./Home.jsx";
import Text from "./Text.jsx";
import { Footer, Header } from "./parts.jsx";

export default function App({ page }) {
  return <><Header page={page} />{page === "home" ? <Home /> : <Text page={page} />}<Footer /></>;
}
