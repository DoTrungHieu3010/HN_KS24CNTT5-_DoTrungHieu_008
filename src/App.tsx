import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Title from "./components/Title";
import List from "./components/List";

export default function App(){
  return (
    <div className="w-screen h-screen bg-purple-600 px-40">
      <Header/>
      <NavBar/>
      <Title/>
      <List/>
    </div>
  )
}