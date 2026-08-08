import { useEffect, useState } from "react";
import styles from "./Header.module.css"

function Header(){
    const [scrolled, setScrolled] = useState(false);
    const [menuAberto, setMenuAberto] = useState(false);
    const [secaoAtiva, setSecaoAtiva] = useState("inicio");

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            const secoes = ["inicio", "sobre", "carreira", "portfolio", "servicos", "contato"];
            secoes.forEach((secao) => {
                const elemento = document.getElementById(secao);
                if (elemento) {
                    const top = elemento.getBoundingClientRect().top;
                    if (top <= 100 && top >= -100) {
                        setSecaoAtiva(secao);
                    }
                }
            });
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return(
        <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
            <h1 className={styles.logo}>Sidney Junior</h1>

            <nav className={styles.nav}>
                <ul className={`${styles.ul} ${menuAberto ? styles.navAberto : ""}`}>
                    <li><a href="#inicio" className={secaoAtiva === "inicio" ? styles.active : ""}>Inicio</a></li>
                    <li><a href="#sobre" className={secaoAtiva === "sobre" ? styles.active : ""}>Sobre</a></li>
                    <li><a href="#carreira" className={secaoAtiva === "carreira" ? styles.active : ""}>Carreira</a></li>
                    <li><a href="#portfolio" className={secaoAtiva === "portfolio" ? styles.active : ""}>Portfolio</a></li>
                    <li><a href="#servicos" className={secaoAtiva === "servicos" ? styles.active : ""}>Serviços</a></li>
                    <li><a href="#contato" className={secaoAtiva === "contato" ? styles.active : ""}>Contato</a></li>
                </ul>          
            </nav>
            <button onClick={() => setMenuAberto(!menuAberto)} className={styles.hamburguer}>☰</button>
        </header>
    )
}

export default Header;