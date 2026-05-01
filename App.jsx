import "./App.css";
import LudoBoard from "./ludoBoard.jsx";
import TodoList from "./TodoList.jsx";
import Lottery from "./lottery.jsx";
import Ticket from "./ticket.jsx";

function App() {
  return (
    <>
      <Lottery n={3} winningSum={15}/>
    </>
  );
}

export default App;