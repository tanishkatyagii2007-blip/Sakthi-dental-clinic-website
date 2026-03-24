import React, { useState } from 'react';

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      q: "Can medication completely relieve tooth pain?",
      a: "No. While medicines can provide temporary relief from pain and swelling, they do not treat the underlying cause. Professional dental care is necessary to diagnose and fix the root issue for a permanent cure."
    },
    {
      q: "Does teeth scaling cause enamel damage?",
      a: "This is a common myth. Scaling (professional cleaning) safely removes plaque and tartar that regular brushing cannot reach. It does not damage the enamel; in fact, it helps prevent gum diseases."
    },
    {
      q: "What is the best age to get braces?",
      a: "The most effective age for orthodontic treatment is usually between 12 and 14 years when the head and mouth are still growing. However, adults can also get braces or clear aligners with great results."
    },
    {
      q: "How often should I visit the dentist?",
      a: "We recommend a routine check-up every 6 months. Regular visits help in early detection of issues, professional cleaning, and maintaining overall oral hygiene."
    },
    {
      q: "Are dental X-rays safe?",
      a: "Yes. At Sakthi Dental Clinic, we use modern digital X-rays that emit very low levels of radiation, making them safe for both adults and children."
    },
    {
      q: "Can medication completely relieve tooth pain? ",
      a: "Not entirely. While medications may offer short-term relief, long-lasting relief requires identifying."

    },
    {
    q: "Does teeth scaling cause enamel damage or gaps between teeth?",
    a: "No. Scaling safely removes plaque and tartar from teeth and below the gum line. It doesn't damage enamel or create gaps. Any temporary sensitivity usually subsides as gums heal and reattach to the teeth."
  },
  {
    q: "Can fluorosis stains be removed through scaling?",
    a: "Scaling can remove extrinsic (surface) stains but not fluorosis, which is an internal stain. Fluorosis may require treatments like bleaching, veneers, or crowns for cosmetic improvement."
  },
  {
    q: "Can painful teeth be treated with fillings?",
    a: "Not always. If the cavity has reached the pulp (innermost layer), a simple filling won't help. In such cases, root canal treatment or tooth extraction might be necessary."
  },
  {
    q: "Is placing a cap or crown necessary after root canal treatment (RCT)?",
    a: "Yes. A crown is recommended after RCT to protect the treated tooth, which may be weaker due to decay. It prevents fractures and adds durability during chewing."
  },
  {
    q: "Can milk teeth need root canal treatment (RCT)?",
    a: "Yes. If a milk tooth has a deep cavity and is likely to remain in the mouth for some time, an RCT can preserve it and prevent infection or early loss."
  },
  {
    q: "How can I maintain good oral hygiene?",
    a: "Brush your teeth twice daily with proper technique, rinse after meals, floss regularly, and schedule routine check-ups every 6 months to maintain healthy teeth and gums."
  },
  {
    q: "What is the best age to get braces?",
    a: "Braces are most effective between ages 12 and 14, when the jaw and teeth are still developing. However, adults can also benefit from orthodontic intervention depending on the condition."
  },
  {
    q: "Do all wisdom teeth need to be removed?",
    a: "No. Wisdom teeth only require removal if they are impacted, infected, or causing pain due to crowding or damage to adjacent teeth."
  },
  {
    q: "Is it important to replace missing teeth after extraction?",
    a: "Yes. Replacing extracted teeth helps maintain proper bite alignment and prevents adjacent teeth from shifting, which can affect chewing and overall oral function."
  }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-slate-50 px-6">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 mb-12 italic">
          Clearing your doubts for a better smile.
        </p>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all"
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left hover:bg-blue-50 transition-colors"
              >
                <span className="font-bold text-gray-800 pr-4">{item.q}</span>
                <span className={`text-2xl text-blue-600 transform transition-transform ${openIndex === index ? 'rotate-45' : 'rotate-0'}`}>
                  +
                </span>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <div className="p-5 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-50">
                  <span className="font-bold text-blue-600">A:</span> {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note from PDF */}
        <div className="mt-12 p-6 bg-blue-100 rounded-2xl text-center">
          <p className="text-blue-800 font-medium italic text-sm">
            "Don't see your question here? Feel free to contact us or visit our clinic in Hosur!"
          </p>
        </div>
      </div>
    </section>
  );
}