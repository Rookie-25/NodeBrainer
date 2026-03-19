"use client";
import { useAppStore } from "@/store/appStore";

export function AppearanceModal() {
  const { appearanceModalOpen, toggleAppearanceModal, themePref, setThemePref, bgStyle, setBgStyle, setCustomBgUrl } = useAppStore();

  if (!appearanceModalOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomBgUrl(reader.result as string);
        setBgStyle("custom");
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-[400px] bg-[#040c1a] border border-white/10 rounded-2xl p-6">
        <h2 className="text-white font-bold mb-4">Appearance</h2>
        
        {/* Theme Selection */}
        <div className="mb-6 flex gap-2">
            {["system", "light", "dark"].map(t => (
                <button key={t} onClick={() => setThemePref(t as any)} 
                    className={`flex-1 p-2 rounded-lg text-[10px] border ${themePref === t ? 'border-blue-500 bg-blue-500/20' : 'border-white/10'}`}>
                    {t.toUpperCase()}
                </button>
            ))}
        </div>

        {/* Background Selection */}
        <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setBgStyle("default")} className="p-2 border border-white/10 rounded-lg text-white/50 text-[10px]">Default</button>
            <button onClick={() => setBgStyle("mesh")} className="p-2 border border-white/10 rounded-lg text-white/50 text-[10px]">Mesh Gradient</button>
            <input type="file" onChange={handleFileUpload} className="col-span-2 text-[10px] text-white/50 mt-2"/>
        </div>
        
        <button onClick={toggleAppearanceModal} className="mt-6 w-full py-2 bg-blue-600 rounded-lg text-[12px] font-bold text-white">Done</button>
      </div>
    </div>
  );
}