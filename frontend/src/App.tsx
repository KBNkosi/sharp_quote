import { BrandWordmark } from './components/BrandWordmark'

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-3xl px-4 py-10 focus-visible:-outline-offset-4 sm:px-8 sm:py-14"
      >
        <h1><BrandWordmark /></h1>
        <p className="mt-6 text-body font-medium">
          Event equipment hire enquiry assistant.
        </p>
        <p className="mt-2 text-caption text-muted-foreground">
          Demo foundation. The enquiry workflow is not yet available.
        </p>
      </main>
    </>
  )
}

export default App
