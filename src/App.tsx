import About from './components/About';
import Footer from './components/Footer';
import Header from './components/Header';
import Welcome from './components/Welcome';
import type { AppProps } from './interfaces/Props';

const App = ({ loadingEnd }: AppProps) => {
    return (
        <div className='wrapper'>
            <Header loadingEnd={loadingEnd} />
            <main>
                <Welcome loadingEnd={loadingEnd} />
                <About />
            </main>
            <Footer />
        </div>
    );
};

export default App;
