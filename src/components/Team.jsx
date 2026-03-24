export default function Team() {
  const docs = [
    { n: "Dr. Anupriya", r: "Founder & Lead Dentist" },
    { n: "Dr. Ananya Iyer", r: "Prosthodontist" },
    { n: "Dr. Meera Subramanian", r: "Endodontist" },
    { n: "Dr. Arvind Kumar", r: "Dental Surgeon" },
    { n: "Dr. Sneha N", r: "Orthodontist" },
    { n: "Dr. Srinivas Rohit Ramanujam", r: "Implantologist" },
    { n: "Dr. Balu", r: "Laser Surgeon" },
    { n: "Dr. Vikram Raj Kishore", r: "Aligners Partner" },
    { n: "Dr. Ajay Jumar", r: "Oral Surgeon" }
  ];

  return (
    <section id="team" className="py-20 bg-slate-50 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">Our Specialist Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 container mx-auto">
        {docs.map((d, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 text-center hover:bg-blue-50 transition">
            <h4 className="text-lg font-bold text-gray-800">{d.n}</h4>
            <p className="text-pink-600 text-sm">{d.r}</p>
          </div>
        ))}
      </div>
    </section>
  );
}