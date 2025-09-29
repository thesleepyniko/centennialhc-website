export default function WebsiteHeader() {

    return (
    <header className="flex fixed top-0 left-0 w-full bg-black border rounded-b-xl border-t-transparent border-x-transparent border-white/80 z-50">        <h1 className="flex items-left p-4 pt-0 flex-1">
            <a href="">
                <img
                src="/chslogo2.png"
                height={150}
                width={150}
                />
            </a>
        </h1>
        <div className="flex-1 gap-8 flex flex-row justify-end pr-8 items-center">
            <nav>
                about us
            </nav>
            <nav>
                another one!
            </nav>
            <nav>
                you didn't expect a third one did ya :3
            </nav>
        </div>
    </header>)
}
