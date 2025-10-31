import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import { staggerContainer, fadeInUp } from '../../lib/motionPresets';
import SolutionDetailModal from './SolutionDetailModal';
import { solutionsData } from '../../lib/solutionsData';

// Определим интерфейс локально
interface SolutionData {
  id: string;
  name: string;
  icon: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  metric: string;
  description: string;
  solutionDetails: string;
  benefits: string[];
}

const ProductsSection: React.FC = () => {
  const [selectedSolution, setSelectedSolution] = useState<SolutionData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openSolutionDetail = (solutionId: string) => {
    const solution = solutionsData.find(s => s.id === solutionId);
    if (solution) {
      setSelectedSolution(solution);
      setIsModalOpen(true);
    }
  };

  return (
    <section className="py-20 bg-bg-secondary">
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
            Мы не продаём "ИИ"
          </motion.h2>
          <motion.p 
            className="text-2xl text-text-secondary max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Мы решаем конкретные проблемы отделов
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {solutionsData.slice(0, 3).map((solution, index) => (
            <motion.div
              key={solution.id}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card 
                variant="glass" 
                hover={true}
                className="h-full p-8 flex flex-col cursor-pointer"
                onClick={() => openSolutionDetail(solution.id)}
              >
                <div className="w-24 h-24 mb-6 self-center flex items-center justify-center">
                  <img 
                    src={solution.icon} 
                    alt={solution.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-center text-text-primary">{solution.name}</h3>
                <div className="text-primary-coral text-center mb-4">{solution.category}</div>
                
                <div className="mb-4">
                  <div className="font-semibold text-text-secondary mb-1">Проблема:</div>
                  <div className="text-text-primary">{solution.problem}</div>
                </div>
                
                <div className="mb-4">
                  <div className="font-semibold text-text-secondary mb-1">Решение:</div>
                  <div className="text-text-primary">{solution.solution}</div>
                </div>
                
                <div className="mb-4">
                  <div className="font-semibold text-text-secondary mb-1">Результат:</div>
                  <div className="text-text-primary">{solution.result}</div>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-200">
                  <div className="text-center font-bold text-primary-teal">{solution.metric}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-12">
          <Link to="/solutions" className="btn-primary px-8 py-4 text-lg font-bold inline-block">
            Смотреть все
          </Link>
        </div>

        {selectedSolution && (
          <SolutionDetailModal 
            solution={selectedSolution} 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
          />
        )}
      </div>
    </section>
  );
};

export default ProductsSection;