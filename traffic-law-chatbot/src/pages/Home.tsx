import { Header } from '../components/Header';
import { ChatWindow } from '../components/ChatWindow';

const Home = () => {
    return (
        <div className="min-h-screen bg-traffic-gradient text-slate-100 flex flex-col">
            <Header />
            <main className="flex-1 flex items-stretch justify-center px-4 py-10">
                <ChatWindow />
            </main>
        </div>
    );
};

export default Home;