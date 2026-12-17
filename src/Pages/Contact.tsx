const actionClass = 'inline-flex min-h-11 items-center self-start rounded-md border border-orange-500 px-4 py-2 font-semibold text-orange-300 hover:bg-orange-500/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400'

export const Contact = () => (
  <main className="mx-auto w-full max-w-6xl px-4 py-8 text-white sm:px-6 sm:py-12">
    <div className="rounded-2xl border border-orange-500/25 bg-black/80 p-5 sm:p-8">
      <h1 className="text-3xl font-semibold sm:text-4xl">Contact</h1>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <section className="flex h-full flex-col gap-3 border-t border-white/20 pt-4">
          <h2 className="text-xl font-semibold">Join the team</h2>
          <p className="text-slate-300">Apply to join Delta Simulations or contribute as a subject matter expert.</p>
          <a
            className={`${actionClass} mt-auto`}
            href="https://forms.gle/7yb7KDQXphNtU13e9"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply now
          </a>
        </section>
        <section className="flex h-full flex-col gap-3 border-t border-white/20 pt-4">
          <h2 className="text-xl font-semibold">General inquiries</h2>
          <p className="break-words text-slate-300">inquiries@deltasimulations.ca</p>
          <a className={`${actionClass} mt-auto`} href="mailto:inquiries@deltasimulations.ca">
            Email us
          </a>
        </section>
      </div>
    </div>
  </main>
)
