export default function Home(){
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Welcome to My School</h1>
      <p className="text-gray-700">A modern portal for students, parents, and teachers.</p>
      <ul className="grid md:grid-cols-3 gap-4">
        <li className="p-4 bg-white rounded-xl shadow">News & Notices</li>
        <li className="p-4 bg-white rounded-xl shadow">Events</li>
        <li className="p-4 bg-white rounded-xl shadow">Achievements</li>
      </ul>
    </section>
  )
}
