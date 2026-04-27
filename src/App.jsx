import './App.module.css';
import { Exercicio1 } from './components/Exercicio1';
import { Exercicio2 } from './components/Exercicio2';
import { Exercicio3 } from './components/Exercicio3';

function App() {
    return (
        <div className={styles.appContainer}>
            <header className={styles.header}>
                <h1>Laboratório de useEffect 🧪</h1>
                <p>Praticando Estados e Efeitos Colaterais no React</p>
            </header>

            <main className={styles.grid}>
                <section className={styles.card}>
                    <Exercicio1 />
                </section>

                <section className={styles.card}>
                    <Exercicio2 />
                </section>

                <section className={styles.card}>
                    <Exercicio3 />
                </section>
            </main>
        </div>
    );
}

export default App;
