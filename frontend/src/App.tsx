import eventHirePhoto from './assets/event-hire.png'
import { AppHeader } from './components/AppHeader'
import { IntroHero } from './components/IntroHero'

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-8 lg:py-16">
        <div className="relative isolate overflow-hidden border border-border bg-card text-card-foreground shadow-sm">
          <img
            src={eventHirePhoto}
            alt=""
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden h-full w-40 rounded-r-[50%] object-cover object-center lg:block"
          />
          <div className="relative lg:ml-40">
            <AppHeader />
            <main
              id="main-content"
              tabIndex={-1}
              className="min-h-80 pb-10 focus-visible:-outline-offset-4 lg:min-h-96"
            >
              <IntroHero />
              <p className="px-6 text-caption text-muted-foreground sm:px-10">
                The enquiry workflow is not yet available.
              </p>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
