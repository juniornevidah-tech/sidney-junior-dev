import styles from "./Hero.module.css"
import { motion } from "framer-motion"
function Hero(){
    return(
        <motion.section id="inicio" className={styles.hero}   className={styles.hero} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <h2>Transformando ideias em experiências digitais</h2>
                <p>Desenvolvedor Front-end especializado em React, construindo interfaces modernas e animadas — cada projeto é um passo na minha jornada, e pode ser o começo da sua também.</p>
                <a href="#contato">Contato</a>
        </motion.section>
    )
}

export default Hero;