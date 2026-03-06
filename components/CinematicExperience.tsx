import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

// Direct links to the provided images
const ENVELOPE_IMG = "https://lh3.googleusercontent.com/d/1s7vhqC3E8OlrUYzd91Lb6eIp098EXdbr";
const LETTER_PAPER_IMG = "https://lh3.googleusercontent.com/d/14IPrVaO4N7XxjHZjiNF6j_42AHXt4Df8";

const CinematicExperience: React.FC = () => {
  const [step, setStep] = useState<'envelope' | 'opening' | 'letter'>('envelope');
  const [studentName] = useState("Alexandre"); // Placeholder for dynamic name
  const [isSealBreaking, setIsSealBreaking] = useState(false);
  
  // Mouse Parallax for Envelope
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const shadowX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const shadowY = useTransform(mouseY, [-0.5, 0.5], [20, -20]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const triggerSealBreak = () => {
    if (isSealBreaking) return;
    setIsSealBreaking(true);
    
    // Sequence: Compress -> Crack -> Break -> Particles
    setTimeout(() => {
      // Crack effect (visual only via state)
      // Break & Particles
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#DAA520', '#B8860B'],
        gravity: 0.5,
        ticks: 200,
        shapes: ['circle'],
      });
      
      // Transition to opening
      setTimeout(() => {
        setStep('opening');
        // Transition to letter
        setTimeout(() => {
          setStep('letter');
        }, 2000);
      }, 1000);
    }, 800);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex items-center justify-center font-serif">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#050505]" />
        <div className="absolute inset-0 opacity-30">
          <ParticlesBackground />
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-900/10 blur-[120px] rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {step === 'envelope' && (
          <motion.div
            key="envelope-scene"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="relative z-10 w-full max-w-2xl aspect-[4/3] flex items-center justify-center cursor-pointer"
            onMouseMove={handleMouseMove}
            style={{ perspective: 1000 }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative w-[500px] h-[350px] transition-shadow duration-300"
              whileHover={{ scale: 1.02 }}
            >
              {/* Envelope Shadow */}
              <motion.div 
                className="absolute inset-0 bg-black/60 blur-2xl rounded-lg translate-y-8 scale-95"
                style={{ 
                  x: shadowX,
                  y: shadowY
                }}
              />
              
              {/* Envelope Body */}
              <div className="relative w-full h-full rounded-sm overflow-hidden shadow-2xl border border-white/5">
                <img 
                  src={ENVELOPE_IMG} 
                  alt="Envelope" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Wax Seal Interaction Area */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    onClick={triggerSealBreak}
                    className="relative w-24 h-24 cursor-pointer group"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-red-600/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {/* The Seal (Visual placeholder if not in the image, but the image has it) */}
                    {/* We overlay a transparent button over the seal in the image */}
                    <div className="w-full h-full rounded-full" />
                    
                    {isSealBreaking && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="w-full h-full bg-white/20 rounded-full animate-ping" />
                      </motion.div>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {step === 'opening' && (
          <motion.div
            key="opening-scene"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-20 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1.2, y: -50 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="relative"
            >
              <img src={ENVELOPE_IMG} alt="Opening Envelope" className="w-[500px] opacity-50 blur-sm" referrerPolicy="no-referrer" />
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: -100, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-64 h-80 bg-[#f5f2ed] shadow-2xl rounded-sm rotate-[-2deg]" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {step === 'letter' && (
          <motion.div
            key="letter-scene"
            initial={{ opacity: 0, y: 50, rotateX: 20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-30 w-full max-w-3xl px-4"
          >
            <div className="relative aspect-[3/4] w-full bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] rounded-sm overflow-hidden">
              {/* Letter Background Image */}
              <img 
                src={LETTER_PAPER_IMG} 
                alt="Letter Paper" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Letter Content */}
              <div className="relative h-full w-full p-8 md:p-16 flex flex-col">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col h-full"
                >
                  <div className="flex-grow overflow-y-auto pr-4 custom-scrollbar">
                    <h2 className="text-xl md:text-2xl text-[#2a2a2a] mb-6 font-serif italic">
                      Estimado e distinto leitor, quem vos fala é a Chanceller, permita-me compartilhar algo com você…
                    </h2>
                    
                    <div className="space-y-6 text-base md:text-lg text-[#3a3a3a] leading-relaxed">
                      <TypingText delay={1000}>
                        Em um mundo cada vez mais rápido e superficial, onde quase tudo acontece através de telas e mensagens instantâneas(feitas por IA, mas que não é o caso desta), decidi sentar, pensar em você e fazer algo que já quase não se faz mais: escrever uma carta…
                      </TypingText>
                      
                      <TypingText delay={5000}>
                        Não uma comunicação institucional comum…(que a gente sabe como é enfadonha haha)
                      </TypingText>
                      
                      <TypingText delay={8000}>
                        Mas algo mais próximo de uma conversa íntima... Mesmo que seja algo considerado ultrapassado nessa sociedade líquida, eu sempre faço questão de fazer bilhetes e cartas para as pessoas mais especiais em minha vida, então considerem-se especiais!
                      </TypingText>

                      <TypingText delay={13000}>
                        A FUST nasceu de um propósito, de um verdadeiro sonho: reunir pessoas que saibam que conhecimento não são apenas informações, mas uma força, um poder capaz de transformar o mundo através das vidas que impactamos através dele, formando líderes que marcam verdadeiramente o mundo com essa missão junto conosco!!
                      </TypingText>

                      <TypingText delay={18000}>
                        Desde o início sabíamos que nenhuma instituição se torna relevante apenas por sua estrutura bonita, seus cursos feitos com o rigor acadêmico necessários ou seus títulos relevantes… Instituições verdadeiramente significativas são constituídas por pessoas quem tem a mesma missão e propósito... E você é uma dessas pessoas!!!
                      </TypingText>

                      <TypingText delay={23000}>
                        Cada aluno que escolhe caminhar de mãos dadas conosco passa a integrar uma comunidade acadêmica que acredita na transformação, tem responsabilidade intelectual e acredita no poder do conhecimento como o maior instrumento de transformação humana e social…
                      </TypingText>

                      <TypingText delay={28000}>
                        A trajetória FUST University reflete um padrão de excelência, prestígio e exclusividade comparável às mais respeitadas instituições acadêmicas do mundo, consolidando a FUST University como um verdadeiro polo de referência intelectual e científica global…
                      </TypingText>

                      <TypingText delay={33000}>
                        Mas, cá entre nós… o verdadeiro valor de uma instituição não está apenas em seus projetos… Está nas pessoas que acreditam nela!!!
                      </TypingText>

                      <TypingText delay={37000}>
                        Por isso esta carta chega até você como um lembrete simples e profundamente verdadeiro: você faz parte desta história!!!
                      </TypingText>

                      <TypingText delay={41000}>
                        E talvez, um dia, quando alguém perguntar sobre sua trajetória, você possa responder com orgulho: “Eu fiz parte do propósito e da missão da FUST University”
                      </TypingText>

                      <TypingText delay={45000}>
                        E se você quiser compartilhar esse momento, nós ficaremos felizes em ver essa história continuar sendo contada através da sua trajetória de vida e como nos encaixamos nela!
                      </TypingText>

                      <TypingText delay={48000} className="font-bold text-[#b91c1c]">
                        #FUSTUniversity
                      </TypingText>
                    </div>

                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 50000 }}
                      className="mt-12 pt-8 border-t border-black/10 pb-8"
                    >
                      <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">Com estima e consideração,</p>
                      <p className="text-2xl font-handwriting text-[#1e3a8a] italic leading-tight">
                        Chanceler<br />
                        Florida University of Science and Theology<br />
                        FUST University
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
              
              {/* Floating Gold Particles Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <ParticlesBackground count={20} color="#DAA520" />
              </div>
            </div>
            
            {/* Back Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 18000 }}
              onClick={() => setStep('envelope')}
              className="mt-8 mx-auto block text-white/40 hover:text-white transition-colors text-sm uppercase tracking-widest"
            >
              Fechar Carta
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TypingText: React.FC<{ children: string; delay: number; className?: string }> = ({ children, delay, className }) => {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const startTyping = () => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(children.slice(0, i + 1));
        i++;
        if (i >= children.length) clearInterval(interval);
      }, 30);
    };

    timeout = setTimeout(startTyping, delay);
    return () => clearTimeout(timeout);
  }, [children, delay]);

  return (
    <p className={className}>
      {displayedText}
      {displayedText.length < children.length && displayedText.length > 0 && (
        <span className="inline-block w-1 h-5 bg-black/20 ml-1 animate-pulse" />
      )}
    </p>
  );
};

const ParticlesBackground: React.FC<{ count?: number; color?: string }> = ({ count = 50, color = "white" }) => {
  const [particles] = useState(() => {
    return [...Array(count)].map(() => ({
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      scale: Math.random() * 0.5 + 0.2,
      opacity: Math.random() * 0.5 + 0.1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10,
      size: Math.random() * 4 + 2 + "px",
    }));
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          initial={{
            x: p.x,
            y: p.y,
            scale: p.scale,
            opacity: p.opacity,
          }}
          animate={{
            y: [null, "-10%", "110%"],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
          }}
        />
      ))}
    </div>
  );
};

export default CinematicExperience;
