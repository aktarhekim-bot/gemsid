
import React, { useState, useRef, useCallback } from 'react';
import { identifyGemstone } from './services/geminiService';
import { GemstoneInfo, AnalysisStatus } from './types';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  Info, 
  MapPin, 
  Activity, 
  History, 
  AlertCircle,
  X,
  ChevronRight,
  Gem
} from 'lucide-react';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<GemstoneInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setStatus(AnalysisStatus.IDLE);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!image) return;
    
    setStatus(AnalysisStatus.LOADING);
    setError(null);

    try {
      const data = await identifyGemstone(image);
      if (data) {
        setResult(data);
        setStatus(AnalysisStatus.SUCCESS);
      } else {
        setError("Görünüşe göre bu bir değerli taş değil. Lütfen net bir taş fotoğrafı yükleyin.");
        setStatus(AnalysisStatus.ERROR);
      }
    } catch (err) {
      setError("Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setStatus(AnalysisStatus.IDLE);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200">
      {/* Header */}
      <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Gem className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-serif">GemstoneID</span>
          </div>
          <div className="hidden md:block text-sm text-gray-400">
            Yapay Zeka Destekli Mücevher Analizi
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Doğanın Gizemlerini <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
              Keşfedin
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Bir fotoğraf yükleyin ve değerli taşınızın ismini, kökenini ve saklı enerjilerini anında öğrenin.
          </p>
        </section>

        {/* Upload Area */}
        <div className="relative group">
          {!image ? (
            <label className="relative block w-full aspect-video md:aspect-[21/9] border-2 border-dashed border-white/10 rounded-3xl hover:border-indigo-500/50 hover:bg-white/5 transition-all cursor-pointer overflow-hidden group">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div className="p-4 bg-white/5 rounded-full group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-medium text-white">Fotoğraf Yükle veya Sürükle</p>
                  <p className="text-sm text-gray-500">JPG, PNG formatları desteklenir</p>
                </div>
              </div>
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageUpload}
                ref={fileInputRef}
              />
            </label>
          ) : (
            <div className="relative rounded-3xl overflow-hidden aspect-video md:aspect-[21/9] bg-black border border-white/10">
              <img src={image} alt="Uploaded" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={reset}
                  className="p-3 bg-red-500/80 hover:bg-red-500 rounded-full text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        {image && status !== AnalysisStatus.SUCCESS && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={startAnalysis}
              disabled={status === AnalysisStatus.LOADING}
              className={`
                px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all
                ${status === AnalysisStatus.LOADING 
                  ? 'bg-white/10 text-gray-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:scale-105 active:scale-95'}
              `}
            >
              {status === AnalysisStatus.LOADING ? (
                <>
                  <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                  Analiz Ediliyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Taşı Tanımla
                </>
              )}
            </button>
          </div>
        )}

        {/* Error State */}
        {status === AnalysisStatus.ERROR && (
          <div className="mt-8 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
            <div>
              <h3 className="font-bold text-red-500">Hata</h3>
              <p className="text-red-200/80">{error}</p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {status === AnalysisStatus.SUCCESS && result && (
          <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Main Info Card */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
               {/* Accent Gradient */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] -mr-32 -mt-32" />
               
               <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full uppercase tracking-widest">
                        {result.rarity || 'Değerli'}
                      </span>
                      <span className="text-gray-500 text-sm">{result.scientificName}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{result.name}</h2>
                    <p className="text-indigo-400 font-medium">Kimyasal: {result.chemicalFormula}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-black/40 p-4 rounded-2xl border border-white/5 flex flex-col items-center min-w-[100px]">
                      <span className="text-xs text-gray-500 uppercase font-semibold">Sertlik</span>
                      <span className="text-2xl font-bold text-white">{result.hardness}</span>
                    </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <InfoSection 
                      icon={<Activity className="w-5 h-5 text-emerald-400" />}
                      title="Metafiziksel Özellikler"
                      content={result.properties}
                    />
                    <InfoSection 
                      icon={<MapPin className="w-5 h-5 text-amber-400" />}
                      title="Bulunduğu Bölgeler"
                      content={result.origins.join(", ")}
                    />
                  </div>
                  <div className="space-y-6">
                    <InfoSection 
                      icon={<History className="w-5 h-5 text-indigo-400" />}
                      title="Tarihçe ve Mitoloji"
                      content={result.history}
                    />
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 flex items-center gap-2">
                         <Info className="w-4 h-4" /> Uzman Notu
                       </h4>
                       <p className="text-sm text-gray-300 italic">
                         Bu veriler yapay zeka tarafından sağlanmıştır. Değerli taşların fiziksel özelliklerini kesinleştirmek için bir gemoloji uzmanına danışılması önerilir.
                       </p>
                    </div>
                  </div>
               </div>

               <div className="mt-10 pt-8 border-t border-white/5 flex justify-center">
                  <button 
                    onClick={reset}
                    className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors text-sm"
                  >
                    Yeni Analiz Başlat <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center text-gray-600 text-sm">
          <p>© 2024 GemstoneID. Değerli taşların dünyasına açılan kapınız.</p>
        </div>
      </footer>
    </div>
  );
};

interface InfoSectionProps {
  icon: React.ReactNode;
  title: string;
  content: string;
}

const InfoSection: React.FC<InfoSectionProps> = ({ icon, title, content }) => (
  <div className="space-y-3">
    <div className="flex items-center gap-2">
      {icon}
      <h3 className="font-bold text-gray-300">{title}</h3>
    </div>
    <p className="text-gray-400 leading-relaxed">{content}</p>
  </div>
);

export default App;
