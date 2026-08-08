import styles from "./Portfolio.module.css"
import fotodashboard from "../assets/Dash-Bord.png"
import Barbearia from "../assets/Barbearia.png"
import Ecommerce from "../assets/E-commerce.png"
import Cep from "../assets/Cep.png"
import { motion } from "framer-motion"
function Portfolio() {
    return (
        <motion.section id="portfolio" className={styles.portfolio} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2>Portfolios/Projetos</h2>
            <ul className={styles.grid}>
                {/*Projeto1*/}
                <li><img src={fotodashboard} alt="Dashboad" className={styles.thumbnail}/>
                    <h3>dashboard-pedidos</h3>
                    <p>O que ele faz: 🔍 Busca em tempo real por cliente   🏷️ Filtro por status (Pago, Pendente, Cancelado)   📊 Cards de resumo com totais automáticos por status    ↕️ Ordenação de colunas (Valor e Data)    🎨 Interface própria, sem templates prontos</p>
                    <h4>Tecnologias</h4>
                    <ul>
                        <li>React</li>
                        <li>JS</li>
                    </ul>
                    <a href="https://dashboard-pedidos-ten.vercel.app" target="_blank">Link</a>
                </li>

                <li><img src={Barbearia} alt="BarbeariaDinho" className={styles.thumbnail}/>
                <h3>barbearia-dinho</h3>
                <p>Site de agendamento online para a Barbearia Dinho Cortes em React. Permite escolher serviços de cabelo e barba, calcular preços e tempo total, definir data com validação de horário e finalizar agendamento via WhatsApp com mensagem pronta. Conta com salvamento automático no navegador, dados persistentes e status de funcionamento em tempo real.</p>
                <h4>Tecnologias</h4>
                <ul>
                    <li>React</li>
                    <li>JS</li>
                    <li>CSS3</li>
                </ul>
                <a href="https://barbearia-dinho.vercel.app" target="_blank">Link</a>
                </li>

                <li><img src={Cep} alt="BuscadodeCep" className={styles.thumbnail}/>
                <h3>react-cep-shipping-calculator</h3>
                <p>Componente React para busca automática de endereço via API ViaCEP e cálculo dinâmico de frete por estado (UF), focado em experiência do usuário (UX) e validações de formulário.</p>
                <h4>Tecnologia</h4>
                <ul>
                    <li>React</li>
                    <li>JS</li>
                </ul>
                <a href="https://react-cep-shipping-calculator.vercel.app">Link</a>
                </li>

                <li><img src={Ecommerce} alt="Ecommerce" className={styles.thumbnail}/>
                <h3>ecommerce-portfólio</h3>
                <p>Tudo construído em React, com Context API + useReducer para gerenciar o carrinho (sem bibliotecas externas de estado), CSS Modules para estilização isolada, e React Router para toda a navegação.</p>
                <h4>Tecnologias</h4>
                <ul>
                    <li>React</li>
                    <li>JS</li>
                    <li>CSS3</li>
                </ul>
                <a href="https://ecommerce-portfolio-cvh3.vercel.app/" target="_blank"></a>
                </li>
            </ul>
        </motion.section>
    )
}

export default Portfolio;