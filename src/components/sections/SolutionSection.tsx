import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../lib/motionPresets';

const SolutionSection: React.FC = () => {
  const comparisonData = [
    {
      criterion: "Контроль",
      giants: { value: "Vendor-Lock. Вы на игле", icon: "❌" },
      spetsnaz: { value: "Ваша собственность", icon: "✅" }
    },
    {
      criterion: "Данные",
      giants: { value: "Облако. Риск утечки", icon: "❌" },
      spetsnaz: { value: "On-Premise. 100% безопасность", icon: "✅" }
    },
    {
      criterion: "Гибкость",
      giants: { value: "SaaS-коробка", icon: "❌" },
      spetsnaz: { value: "Нейрохирургия интеграций", icon: "✅" }
    },
    {
      criterion: "Будущее",
      giants: { value: "Зависимость от цен", icon: "❌" },
      spetsnaz: { value: "Future-Proof. Любое AI-ядро", icon: "✅" }
    },
    {
      criterion: "Старт",
      giants: { value: "Месяцы тендеров", icon: "❌" },
      spetsnaz: { value: "48 часов до прототипа", icon: "✅" }
    }
  ];

  return (
    <section className="py-20 bg-white" id="solution">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
            variants={fadeInUp}
          >
            Мы не Сбер и не Яндекс
          </motion.h2>
          <motion.p 
            className="text-2xl text-text-secondary max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            И в этом ваше главное преимущество
          </motion.p>
        </motion.div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-4 text-left text-text-secondary font-semibold">Критерий</th>
                <th className="p-4 text-center text-red-500 font-semibold">❌ Гиганты (Сбер, Яндекс)</th>
                <th className="p-4 text-center text-green-500 font-semibold">✅ AI-Spetsnaz</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((item, index) => (
                <motion.tr 
                  key={index}
                  className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <td className="p-4 font-medium text-text-primary">{item.criterion}</td>
                  <td className="p-4 text-center text-red-500">{item.giants.icon} {item.giants.value}</td>
                  <td className="p-4 text-center text-green-500">{item.spetsnaz.icon} {item.spetsnaz.value}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <motion.div 
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div 
            variants={fadeInUp}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary-purple/10 flex items-center justify-center mx-auto mb-4">
              <img 
                src="/images/solution1.png" 
                alt="Безопасность" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <h3 className="text-xl font-bold mb-2">Безопасность</h3>
            <p className="text-text-secondary">Ваши данные остаются только у вас</p>
          </motion.div>
          
          <motion.div 
            variants={fadeInUp}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary-teal/10 flex items-center justify-center mx-auto mb-4">
              <img 
                src="/images/solution2.png" 
                alt="Скорость" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <h3 className="text-xl font-bold mb-2">Скорость</h3>
            <p className="text-text-secondary">Решения за 72 часаЫ, а не месяцы</p>
          </motion.div>
          
          <motion.div 
            variants={fadeInUp}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary-gold/10 flex items-center justify-center mx-auto mb-4">
              <img 
                src="/images/solution3.png" 
                alt="Интеграция" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <h3 className="text-xl font-bold mb-2">Интеграция</h3>
            <p className="text-text-secondary">Подключаемся к вашим системам</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;