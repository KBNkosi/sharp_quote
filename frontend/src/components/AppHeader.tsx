import { BrandWordmark } from './BrandWordmark'

export function AppHeader() {
  return (
    <header className="flex flex-col gap-3 border-b border-border px-6 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-10">
      <BrandWordmark />
      <p className="text-caption font-semibold sm:border-l sm:border-input sm:py-2 sm:pl-6 lg:text-body">
        Event Equipment Hire Enquiry Assistant
      </p>
    </header>
  )
}
