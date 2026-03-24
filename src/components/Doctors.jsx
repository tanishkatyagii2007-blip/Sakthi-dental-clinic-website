const Doctors = () => {
  const docs = [
    { n: "Dr. Anupriya", r: "Founder & Lead Dentist (20+ Years Exp.)" },
    { n: "Dr. Ananya Iyer", r: "Prosthodontist" },
    { n: "Dr. Meera Subramanian", r: "Endodontist" },
    { n: "Dr. Arvind Kumar", r: "Dental Surgeon" },
    { n: "Dr. Sneha N", r: "Orthodontist" },
    { n: "Dr. Srinivas Rohit Ramanujam", r: "Implantologist" },
    { n: "Dr. Balu", r: "Laser Surgeon" },
    { n: "Dr. Vikram Raj Kishore", r: "Aligners Partner" },
    { n: "Dr. Ajay Jumar", r: "Oral & Maxillofacial Surgeon" }
  ];

  return (
    <section className="py-16 bg-white px-6">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Our Specialist Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {docs.map((d, i) => (
            <div key={i} className="p-6 rounded-2xl bg-pink-50 border border-pink-100">
              <h3 className="text-xl font-bold text-gray-800">{d.n}</h3>
              <p className="text-pink-600 font-medium">{d.r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Doctors;