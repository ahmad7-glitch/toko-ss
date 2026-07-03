import ScrollReveal from '@/components/motion/ScrollReveal';
import { BUSINESS } from '@/lib/constants';

export default function ContactInfoCard() {
  return (
    <ScrollReveal delay={0.1}>
      <div className="space-y-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary">mail</span>
            <span className="text-label-md text-on-surface-variant uppercase tracking-wide">
              Email Support
            </span>
          </div>
          <p className="text-body-md font-semibold text-on-surface">
            {BUSINESS.email}
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary">share</span>
            <span className="text-label-md text-on-surface-variant uppercase tracking-wide">
              Follow Us
            </span>
          </div>
          <div className="flex gap-4">
            <a
              href={BUSINESS.social.instagram}
              className="text-body-md text-on-surface hover:text-primary transition-colors"
            >
              Instagram
            </a>
            <a
              href={BUSINESS.social.linkedin}
              className="text-body-md text-on-surface hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
