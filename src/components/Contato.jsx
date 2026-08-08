import styles from "./Contatos.module.css";
import { motion } from "framer-motion";
import { useState } from "react";
function Contato() {
    const [enviado, setEnviado] = useState(false);
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [mensagem, setMensagem] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        setEnviado(true);
        setNome("");
        setEmail("");
        setMensagem("");
    }

    return (
        <motion.section id="contato" className={styles.contato} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}> 
        <h2>Vamos construir algo juntos?</h2>
        <p>Tem um projeto em mente? Preencha o formulário abaixo ou me chame direto no WhatsApp — vou adorar conversar sobre como posso ajudar.</p>

        <form onSubmit={handleSubmit}>
            <label>
                Nome
                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}/>
            </label>

            <label>
                Email
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </label>

            <label>
                Mensagem
                <textarea name="" id="" value={mensagem} onChange={(e) => setMensagem(e.target.value)}></textarea>
            </label>

                <button>{enviado ? "Enviado! ✓" : "Enviar"}</button>
        </form>

        <ul>
            <li><a href="https://wa.me/5584997087443">WhatsApp</a></li>
            <li><a href="https://www.linkedin.com/in/sidney-junior-dev" target="_blank">LinkedIn</a></li>
            <li><a href="https://github.com/juniornevidah-tech" target="_blank">GitHub</a></li>
            <li><a href="https://www.instagram.com/devsidney_916?igsh=MxhwcWo4NWM2ejljZg==">Instagram</a></li>
        </ul>
        </motion.section>
    )
}

export default Contato;