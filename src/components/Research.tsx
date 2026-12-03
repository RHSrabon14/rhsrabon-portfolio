import { motion } from "framer-motion";
import { Users, Brain, Cpu, Shield, FileText, Download, ExternalLink } from "lucide-react";
import { interests, researchProjects } from "../data/research";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "users": return <Users size={24} />;
    case "brain": return <Brain size={24} />;
    case "cpu": return <Cpu size={24} />;
    case "shield": return <Shield size={24} />;
    default: return <FileText size={24} />;
  }
};

export default function Research() {
  return (
    <section id="research" className="py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold text-text">
            Research & <span className="text-accent">Interests</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl">The technical domains I am actively exploring, studying, and applying in my projects.</p>
        </motion.div>

        {/* Interests Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {interests.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-white/10 bg-surface/50 hover:border-accent/50 transition-colors group flex gap-5 items-start"
            >
              <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                {getIcon(item.icon)}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-text mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research Projects Section */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h3 className="font-display text-2xl font-semibold text-text mb-6">Research Papers</h3>
          
          {researchProjects.length > 0 ? (
            <div className="space-y-6">
               {researchProjects.map((proj, i) => (
                 <div key={i} className="p-6 md:p-8 bg-surface/50 border border-white/10 rounded-2xl flex flex-col md:flex-row gap-8 justify-between items-start md:items-center hover:border-accent/30 transition-colors">
                    
                    {/* Left Side: Paper Info */}
                    <div className="flex-1">
                      <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase mb-4">
                        {proj.status === "completed" ? "Published Research" : "Research In Progress"}
                      </div>
                      <h4 className="text-xl md:text-2xl font-display font-bold text-text leading-tight mb-2">
                        {proj.title}
                      </h4>
                      <p className="text-sm text-muted mb-4">
                        <span className="font-semibold text-text/80">Authors:</span> {proj.authors}
                      </p>
                      <p className="text-muted text-sm leading-relaxed">
                        {proj.abstract}
                      </p>
                    </div>

                    {/* Right Side: Action Buttons */}
                    {proj.pdfUrl && (
                      <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-8">
                        <a 
                          href={proj.pdfUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent hover:bg-accent/80 text-white font-medium transition-colors whitespace-nowrap"
                        >
                          <ExternalLink size={18} /> Read Paper
                        </a>
                        <a 
                          href={proj.pdfUrl} 
                          download
                          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-text font-medium transition-colors whitespace-nowrap"
                        >
                          <Download size={18} /> Download
                        </a>
                      </div>
                    )}

                 </div>
               ))}
            </div>
          ) : (
            <div className="p-10 border border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center text-center bg-surface/20">
              <FileText size={48} className="text-muted mb-4 opacity-50" />
              <p className="text-muted text-lg">No formal research papers published yet.</p>
              <p className="text-sm text-muted/60 mt-2">Currently exploring these topics through practical projects like ElderSafe and Smart Bus Tracking.</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}