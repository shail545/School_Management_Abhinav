export default function Admissions(){
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Admissions</h1>
      <p className="text-gray-700">Fill the online form and our team will contact you.</p>
      <form className="bg-white p-4 rounded-xl shadow grid gap-3 max-w-xl">
        <input className="border rounded p-2" placeholder="Student Name"/>
        <input className="border rounded p-2" placeholder="Parent Email"/>
        <select className="border rounded p-2">
          <option>Class 1</option>
          <option>Class 2</option>
        </select>
        <button className="bg-blue-600 text-white rounded p-2">Submit</button>
      </form>
    </section>
  )
}
