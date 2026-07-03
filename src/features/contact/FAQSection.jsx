'use client';

import FAQItem from '@/components/ui/FAQItem';
import ScrollReveal from '@/components/motion/ScrollReveal';

const FAQ_ITEMS = [
  {
    question: 'What file formats do you accept for printing?',
    answer:
      'We accept PDF, DOCX, PPTX, PNG, JPG, and most common document formats. For best results, we recommend PDF format with high-resolution images (300 DPI). If you have a specific format requirement, please contact us via WhatsApp for assistance.',
  },
  {
    question: 'How long does bulk printing typically take?',
    answer:
      'Standard orders are completed within 1-2 business days. Express/kilat printing is available for urgent orders with same-day completion, subject to availability. Large bulk orders (>500 pages) may require additional time — please contact us for an estimated timeline.',
  },
  {
    question: 'Can I get a custom quote for specific paper weights?',
    answer:
      'Absolutely! We offer various paper options including HVS 70-80gr, Art Paper 120-260gr, Glossy Photo Paper, and specialty stocks. Contact us via WhatsApp or visit our store for a personalized quote based on your specific requirements.',
  },
];

export default function FAQSection() {
  return (
    <section className="px-gutter py-section-padding-mobile">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-8">
            <h2 className="text-headline-lg font-bold text-on-surface mb-2">
              Common Questions
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Everything you need to know about our services.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
