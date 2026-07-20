import { Minus, Plus } from 'lucide-react';
import React, { useState } from 'react'

function Faqs() {

    type Faq = {
  id: number;
  question: string;
  answer: React.ReactNode;
};

const faqs: Faq[] = [
  {
    id: 1,
    question: "Are the furniture and decorations in the gallery included in the purchase?",
    answer: (
      <div className="space-y-3">
        <p>
          The standard purchase includes the house structure and built-in features only. 
          Furniture and decorations shown in the gallery are for illustration purposes and not part of the purchase.
        </p>
        <p>However, we do offer optional furnishing packages if you would like a move-in-ready home. These packages typically include:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Living Room</strong>: Sofa set, coffee table, TV cabinet, lighting fixtures.</li>
          <li><strong>Dining Area</strong>: Dining table, chairs, accent decor.</li>
          <li><strong>Bedrooms</strong>: Beds, wardrobes, side tables, bedding options.</li>
          <li><strong>Kitchen & Pantry</strong>: Extra storage units, selected appliances, bar stools (depending on package).</li>
          <li><strong>Decorations</strong>: Wall art, rugs, and accessories to complete the look.</li>
        </ul>
        <p>This way, you can either fully personalize your interiors or choose from our curated packages for added convenience.</p>
      </div>
    ),
  },
  {
    id: 2,
    question: "Will the property I purchase look exactly like the gallery images?",
    answer: <p>The gallery images are for design inspiration. The actual finishes, layouts, and materials may vary slightly based on the cluster type and package you select. We will provide detailed specs before purchase.</p>,
  },
  {
    id: 3,
    question: "Can I visit a show unit to see the interiors in person?",
    answer: <p>Yes, absolutely. We have fully furnished show units available for viewing. Please contact our sales team to book a visit at your convenience.</p>,
  },
  {
    id: 4,
    question: "Can I request changes to the kitchen, bedroom, or living room layouts?",
    answer: <p>Minor layout customizations can be requested during the early construction phase. Major structural changes depend on the cluster and will be discussed with our design team.</p>,
  },
  {
    id: 5,
    question: "Do you provide different design themes for the interiors?",
    answer: <p>Yes. We offer 3 curated interior themes: Modern Minimalist, Scandinavian Warm, and Classic Elegant. You can also opt for a fully custom design with our interior team.</p>,
  },
];


  const [openId, setOpenId] = useState<number | null>(1); // 1 = first FAQ open by default

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };
  return (
     <section className="w-full bg-white py-16 px-4 md:px-12">
      <div className="max-w-3xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-black text-center mb-10">
          FAQs after our <br /> customer sees gallery
        </h2>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-gray-50 rounded-lg">
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex justify-between items-center text-left p-5"
              >
                <span className="text-base font-medium text-black pr-4">{faq.question}</span>
                <span className="bg-gray-200 rounded p-1 flex-shrink-0">
                  {openId === faq.id ? <Minus size={16} className='text-black'/> : <Plus size={16} className='text-black'/>}
                </span>
              </button>

              {/* Answer */}
              {openId === faq.id && (
                <div className="px-5 pb-5 text-sm text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Faqs