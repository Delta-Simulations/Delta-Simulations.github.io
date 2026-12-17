import { Link } from 'react-router-dom'

const actionClass = 'inline-flex min-h-12 items-center justify-center rounded-lg border-2 bg-black px-3 py-2 text-center font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400'
const secondaryActionClass = `${actionClass} border-slate-500 hover:border-slate-300 hover:bg-black/50`

export const Home = () => (
  <main className="mx-auto grid min-h-[83.333%] w-full max-w-6xl content-center items-center gap-6 px-4 py-10 text-center text-white sm:px-6 lg:grid-cols-2 lg:gap-10 lg:text-left">
    <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Delta Simulations</h1>
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-4">
      <p className="max-w-sm text-center">
        We are an open-source development community dedicated to creating high-fidelity aircraft for flight simulation.
      </p>
      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        <Link className={secondaryActionClass} to="/about">About Us</Link>
        <a
          className={secondaryActionClass}
          href="https://discord.gg/delta-simulations-843936830369431572"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn More
        </a>
        <a
          className={`${actionClass} col-span-2 border-orange-500 text-lg hover:bg-orange-950`}
          href="https://github.com/Delta-Simulations"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Now
        </a>
      </div>
    </div>
  </main>
)
