import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import { Mail, Phone, User, MessageCircle } from 'lucide-react';
import { staggerContainer, fadeInUp } from '../../lib/motionPresets';

const CTASection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    telegram: ''
  });
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (consent) {
      // In a real app, you would send the form data to your backend
      console.log('Form submitted:', { ...formData, consent });
      
      // Здесь будет код для отправки данных на бэкенд
      // Пока что просто показываем сообщение об успешной отправке
      setSubmitted(true);
      
      // Reset form after submission
      setTimeout(() => {
        setFormData({ name: '', phone: '', email: '', telegram: '' });
        setConsent(false);
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary-coral to-primary-teal" id="contact">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
            variants={fadeInUp}
          >
            Нам не нужны ваши деньги
          </motion.h2>
          <motion.p 
            className="text-2xl text-white/90 max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Нам не нужно ТЗ на 100 страниц
          </motion.p>
          <motion.p 
            className="text-xl text-white/80 max-w-2xl mx-auto mt-6"
            variants={fadeInUp}
          >
            Всё, что нам нужно для доказательства —
            один контакт и 72 часа
          </motion.p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {submitted ? (
            <motion.div 
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-12 text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="text-6xl mb-6">🎉</div>
              <h3 className="text-3xl font-bold text-text-primary mb-4">Спасибо за заявку!</h3>
              <p className="text-text-secondary mb-6">
                Мы свяжемся с вами в ближайшее время для начала 72-Hour Challenge
              </p>
              <div className="inline-block animate-bounce">
                <div className="text-4xl">🚀</div>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-text-primary font-medium mb-2 flex items-center">
                    <User size={18} className="mr-2" /> Имя
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-coral focus:border-transparent"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-text-primary font-medium mb-2 flex items-center">
                    <Phone size={18} className="mr-2" /> Телефон
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-coral focus:border-transparent"
                    placeholder="+7 (XXX) XXX-XX-XX"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-text-primary font-medium mb-2 flex items-center">
                    <Mail size={18} className="mr-2" /> Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-coral focus:border-transparent"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="telegram" className="block text-text-primary font-medium mb-2 flex items-center">
                    <MessageCircle size={18} className="mr-2" /> Telegram
                  </label>
                  <input
                    type="text"
                    id="telegram"
                    name="telegram"
                    value={formData.telegram}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-coral focus:border-transparent"
                    placeholder="@username"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={() => setConsent(!consent)}
                    required
                    className="mt-1 mr-2"
                  />
                  <span className="text-text-secondary">
                    Соглашаюсь на обработку данных
                  </span>
                </label>
              </div>
              
              <button 
                type="submit"
                className="w-full btn-primary text-lg py-4"
              >
                Запустить 72-Hour Challenger
              </button>
              
              <div className="flex justify-center mt-6 space-x-6">
                <div className="text-center">
                  <div className="text-text-primary font-bold text-lg">100%</div>
                  <div className="text-text-primary text-sm">NDA</div>
                </div>
                <div className="text-center">
                  <div className="text-text-primary font-bold text-lg">0₽</div>
                  <div className="text-text-primary text-sm">риски</div>
                </div>
                <div className="text-center">
                  <div className="text-text-primary font-bold text-lg">72ч</div>
                  <div className="text-text-primary text-sm">результат</div>
                </div>
              </div>
            </form>
          )}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Button 
            variant="secondary" 
            size="lg" 
            className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
            glow={true}
            onClick={() => window.open('https://t.me/valery_worl', '_blank')}
          >
            <MessageCircle className="mr-2" />
            Написать в Telegram
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;