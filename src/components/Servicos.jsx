import styles from "./Servicos.module.css"
import { motion } from "framer-motion"
function Servicos(){
    return(
        <motion.section id="servicos" className={styles.servicos} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2>Serviços</h2>
            <ul className={styles.grid}>
                <li>
                    <h3>Sites institucionais</h3>
                    <p>Um site profissional pra apresentar seu negócio, com as informações que seus clientes precisam encontrar rápido: quem você é, o que você oferece e como entrar em contato. Ideal pra quem quer presença online sólida e confiável.</p>
                    <p>Valor sob consulta</p>
                    <a href="#contato">Contato</a>
                </li>

                <li>
                    <h3>Landing pages</h3>
                    <p>Uma página única e direta ao ponto, focada em um objetivo específico — vender um produto, divulgar um serviço ou captar contatos. Perfeita pra campanhas, lançamentos ou ofertas que precisam converter rápido.</p>
                    <p>Valor sob consulta</p>
                    <a href="#contato">Contato</a>
                </li>

                <li>
                    <h3>Sistemas web simples</h3>
                    <p>Aplicações feitas sob medida pra resolver um problema específico do seu negócio — como um painel de controle, um sistema de cadastro ou uma ferramenta interna. Feito em React, com interface moderna e fácil de usar.</p>
                    <p>Valor sob consulta</p>
                    <a href="#contato">Contato</a>
                </li>
            </ul>
        </motion.section>
    )
}

export default Servicos;