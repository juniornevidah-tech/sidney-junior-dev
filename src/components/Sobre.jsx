import styles from "./Sobre.module.css"
import { motion } from "framer-motion"
function Sobre(){
    return(
        <motion.section id="sobre" className={styles.sobre} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2>Sobre mim</h2>
            <p>Entrei na programação porque me apaixonei pela forma como cada tecnologia se comporta — e essa curiosidade nunca parou. Trabalho com foco total em comunicação clara e prazos cumpridos, porque acredito que confiança se constrói com atitude, não só com código.</p>

            <p>Meu objetivo é crescer nessa área até atuar em uma empresa fora do Brasil, resolvendo problemas reais através da programação. Cada projeto que construo — mesmo os pessoais — é um passo nessa direção.</p>

            <h3>Tecnologias</h3>
            <ul>
                <li>React</li>
                <li>JS</li>
                <li>HTML5</li>
                <li>CSS3</li>
                <li>Git</li>
                <li>GitHub</li>
            </ul>
        </motion.section>
    )
}

export default Sobre;