import './App.css'
import NavBar from "@/components/NavBar.tsx"
import Hero from '@/components/Hero/index.tsx'
import VerticalStripes from '@/components/VerticalStrips'
import VerticalDots from '@/components/VerticalDots'

function App() {
    return (
        <main className=''>
            <NavBar />
            <Hero />
            <div className="h-15">
                <VerticalStripes />
            </div>
        </main>
    )
}

export default App
