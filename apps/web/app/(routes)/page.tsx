import Link from 'next/link'

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold p-4">Welcome</h1>
      <div className="bg-base p-4">
        <h2 className=" font-semibold text-primary">Kansas Democratic Party</h2>
      </div>
      <div className="bg-primary p-4">
        <h2 className=" font-semibold text-white">Kansas Democratic Party</h2>
      </div>
      <div className="bg-base p-4">
        <h2 className=" font-semibold text-primary">Kansas Democratic Party</h2>
      </div>
      <div className="bg-secondary p-4">
        <h2 className=" font-semibold text-white">Kansas Democratic Party</h2>
      </div>
      <div className="bg-base  p-4">
        <h2 className=" font-semibold text-primary">Kansas Democratic Party</h2>
      </div>
      <div className="bg-tertiary  p-4">
        <h2 className=" font-semibold text-white">Kansas Democratic Party</h2>
      </div>      
      <nav className="space-x-4">
        <Link href="/orgs/">Organizations</Link>
        <Link href="/people/">People</Link>
        <Link href="/press/">Press Releases</Link>
      </nav>
    </div>
  )
}
