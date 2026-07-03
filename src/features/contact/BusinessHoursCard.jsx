import ScrollReveal from '@/components/motion/ScrollReveal';
import { BUSINESS_HOURS_EN } from '@/lib/constants';

export default function BusinessHoursCard() {
  return (
    <ScrollReveal>
      <div className="bg-primary-container rounded-2xl p-6 border border-outline-variant/20">
        <div className="flex items-center gap-3 mb-4">
          <span className="material-symbols-outlined text-on-primary-container">
            schedule
          </span>
          <h3 className="text-label-md font-bold text-on-primary-container">
            Business Hours
          </h3>
        </div>

        <div className="space-y-3">
          {BUSINESS_HOURS_EN.map((item) => (
            <div key={item.day} className="flex justify-between items-center">
              <span className="text-body-md text-on-primary-container/80">
                {item.day}
              </span>
              <span
                className={`text-label-md font-medium ${
                  item.isClosed
                    ? 'text-error'
                    : 'text-on-primary-container'
                }`}
              >
                {item.hours}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-on-primary-container/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-label-sm text-on-primary-container/80">
              Open until 21:00
            </span>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
