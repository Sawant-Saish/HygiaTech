import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ParticlesBackground from './components/ui/ParticlesBackground';
import Preloader from './components/ui/Preloader';
import Hero from './components/hero/Hero.jsx';
import TeamGrid from './components/team/TeamGrid.jsx';
import ProblemSolution from './components/sections/ProblemSolution.jsx';
import TechStack from './components/sections/TechStack.jsx';
import Dashboard from './components/dashboard/Dashboard.jsx';
import UseCases from './components/sections/UseCases.jsx';
import Solution from './components/sections/Solution.jsx';
import Architecture from './components/sections/Architecture.jsx';
import DustbinLogin from './components/auth/DustbinLogin.jsx';
import AdminDashboard from './components/dashboard/AdminDashboard';

function App() {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState(null); // 'user' | 'admin'
    const [userData, setUserData] = useState(null);
    const [showLogin, setShowLogin] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2500);
        return () => clearTimeout(timer);
    }, []);

    const handleLogin = (role, data) => {
        setIsAuthenticated(true);
        setUserRole(role);
        setUserData(data);
        setShowLogin(false);
    };

    return (
        <>
            {loading && <Preloader />}

            {/* Smart Bin Login */}
            <DustbinLogin
                isOpen={showLogin || !isAuthenticated}
                onClose={() => { if (isAuthenticated) setShowLogin(false); }}
                onLogin={handleLogin}
                isLocked={!isAuthenticated}
                title="Smart Bin"
            />

            {/* Main Site */}
            {isAuthenticated && (
                <div className="min-h-screen bg-transparent text-white font-sans">
                    <ParticlesBackground />
                    <Navbar onLoginClick={() => setShowLogin(true)} />

                    <main className="relative z-10">
                        {userRole === 'admin' ? (
                            <AdminDashboard />
                        ) : (
                            <>
                                <Hero />
                                <ProblemSolution />
                                <Solution />
                                <Architecture />
                                <TechStack />
                                <Dashboard user={userData} />
                                <UseCases />
                                <TeamGrid />
                            </>
                        )}
                    </main>

                    <Footer />

                    {/* Floating Smart Bin Button */}
                    <button
                        onClick={() => setShowLogin(true)}
                        className="fixed bottom-8 right-8 z-40 flex items-center gap-2 
                                   px-5 py-4 rounded-full bg-teal-500 text-white 
                                   shadow-lg hover:scale-110 transition-transform"
                        title="Open Smart Bin Login"
                    >
                        <span className="text-xl">🗑️</span>
                        <span className="font-semibold">Smart Bin</span>
                    </button>
                </div>
            )}
        </>
    );
}

export default App;
