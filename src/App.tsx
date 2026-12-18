import About from './components/About';
import Footer from './components/Footer';
import Header from './components/Header';
import Letter from './components/Letter';
import Presentations from './components/Presentations';
import Shirts from './components/Shirts';
import Welcome from './components/Welcome';
import type { AppProps } from './interfaces/Props';

const App = ({ loadingEnd }: AppProps) => {
    return (
        <div className='wrapper'>
            <Header loadingEnd={loadingEnd} />
            <main>
                <Welcome loadingEnd={loadingEnd} />
                <About />
                <Presentations />
                <Shirts />
                <Letter />
            </main>
            <Footer />
        </div>
    );
};

export default App;
