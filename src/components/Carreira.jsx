import styles from "./Carreira.module.css"
import { motion } from "framer-motion"
function Carreira(){
    return (
        <motion.section id="carreira" className={styles.carreira} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} viewport={{ once: true }}>
            <h2>Minha Jornada</h2>
            <p>Cada etapa me trouxe até aqui — e ainda tem muita estrada pela frente.</p>
            <ol>
                <li>Marco 1 — O início: Comecei estudando lógica de programação por conta própria e dei um passo mais estruturado com um curso de JavaScript na Guanabara. Sem faculdade ainda, mas com muita vontade de aprender.</li>

                <li>Marco 2 — Onde estou: Pratico constantemente, criando de 2 a 3 projetos pessoais por semana pra evoluir. Estou em busca dos meus primeiros clientes — e cada projeto novo é um degrau a mais nessa construção.</li>

                <li>Marco 3 — Onde quero chegar: Cursar Engenharia de Software, dominar novas linguagens e, no futuro, atuar em uma empresa fora do Brasil, resolvendo problemas reais através da tecnologia.</li>
            </ol>
        </motion.section>
    )
}

export default Carreira;