import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { staggerContainer, fadeInUp } from '../../lib/motionPresets';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      id: 1,
      title: "Информационный хаос",
      description: "Гигабайты данных похоронены в папках. Поиск занимает часы.",
      metric: "80% времени на поиск",
      icon: "/images/ProblemHaos.png"
    },
    {
      id: 2, 
      title: "Раздутый бэк-офис",
      description: "80% работы бухгалтерии — механическая рутина. Прямые убытки ежедневно.",
      metric: "70% расходов впустую",
      icon: "/images/problemoffice.png"
    },
    {
      id: 3,
      title: "«Зоопарк» ПО",
      description: "1С, Excel, самописные программы. Данные не сходятся. Аналитика невозможна.",
      metric: "5+ несовместимых систем",
      icon: "/images/problemzoo.png"
    },
    {
      id: 4,
      title: "Паралич выбора",
      description: "Страх vendor-lock и проблем с безопасностью блокирует развитие.",
      metric: "95% компаний боятся начать",
      icon: "/images/problemzam.png"
    }
  ];

  return (
    <section className="py-20 bg-bg-secondary" id="problem">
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
            Цифровой скрежет в тяжёлой индустрии
          </motion.h2>
          <motion.p 
            className="text-2xl text-text-secondary max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Вы узнаете эту боль
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-[25px]"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {problems.map((problem, index) => (
            <motion.div
              key={problem.id}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card 
                variant="glass" 
                hover={true}
                className="h-full flex flex-col items-center text-center p-8"
              >
                <motion.div 
                  className="w-[162px] h-[162px] mb-6 flex items-center justify-center"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <img 
                    src={problem.icon} 
                    alt={problem.title} 
                    className="w-full h-full object-contain"
                  />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-text-primary">{problem.title}</h3>
                <p className="text-text-secondary mb-4 flex-grow">{problem.description}</p>
                <div className="text-primary-coral font-bold text-lg">{problem.metric}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;