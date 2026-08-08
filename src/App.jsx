import Header from "./components/Header";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Carreira from "./components/Carreira";
import Portfolio from "./components/Portfolio";
import Servicos from "./components/Servicos";
import Contato from "./components/Contato";
import styles from "./App.module.css"

function App() {
  return (
    <>
    <Header />
      <main className={styles.app}>
        <Hero /> <Sobre /> <Carreira /> <Portfolio /> <Servicos /> <Contato />     
      </main>
      </>
  )
}

export default App;
