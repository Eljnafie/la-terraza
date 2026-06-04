import React, { useState, useEffect } from "react";
import { useMenu } from "../context/MenuContext";
import { MenuSectionType, MenuItem } from "../types";
import { Plus, Trash2, Save, ArrowLeft, RotateCcw } from "lucide-react";

export default function AdminPanel() {
  const { menuList, setMenuList, resetToDefault } = useMenu();
  const [localData, setLocalData] = useState<Record<string, MenuSectionType>>(menuList);
  const [activeKey, setActiveKey] = useState<string>(Object.keys(menuList)[0] || "");
  const [saveMessage, setSaveMessage] = useState("");

  // Update local wrapper when context propagates
  useEffect(() => {
    setLocalData(menuList);
    if (!menuList[activeKey] && Object.keys(menuList).length > 0) {
      setActiveKey(Object.keys(menuList)[0]);
    }
  }, [menuList]);

  const handleSave = () => {
    setMenuList(localData);
    setSaveMessage("Saved!");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleAddSection = () => {
    const newKey = `section_${Date.now()}`;
    setLocalData((prev) => ({
      ...prev,
      [newKey]: { title: "New Section", items: [] },
    }));
    setActiveKey(newKey);
  };

  const handleDeleteSection = (key: string) => {
    if (activeKey === key) {
      const keys = Object.keys(localData);
      const nextKey = keys.find(k => k !== key) || "";
      setActiveKey(nextKey);
    }
    
    setLocalData((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const updateSectionField = (field: keyof MenuSectionType, value: string) => {
    setLocalData((prev) => ({
      ...prev,
      [activeKey]: { ...prev[activeKey], [field]: value },
    }));
  };

  const handleAddItem = () => {
    setLocalData((prev) => {
      const section = prev[activeKey];
      return {
        ...prev,
        [activeKey]: {
          ...section,
          items: [...section.items, { name: "New Item", price: 0 }],
        },
      };
    });
  };

  const updateItem = (index: number, field: keyof MenuItem, value: string | number) => {
    setLocalData((prev) => {
      const section = prev[activeKey];
      const newItems = [...section.items];
      newItems[index] = { ...newItems[index], [field]: value };
      return {
        ...prev,
        [activeKey]: { ...section, items: newItems },
      };
    });
  };

  const deleteItem = (index: number) => {
    setLocalData((prev) => {
      const section = prev[activeKey];
      const newItems = section.items.filter((_, i) => i !== index);
      return {
        ...prev,
        [activeKey]: { ...section, items: newItems },
      };
    });
  };

  const activeSection = localData[activeKey];
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@laterraza.com' && password === 'admin12345') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid email or password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#fcf9f2] font-sans flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full border border-cyan-800/10">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-bold text-[#1e3c50] mb-2">Admin Login</h1>
            <p className="text-cyan-800/70">Please sign in to manage the menu.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-cyan-900 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#1e3c50] outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-cyan-900 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#1e3c50] outline-none"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-[#1e3c50] hover:bg-[#2a526d] text-white rounded-lg font-medium transition-colors shadow-sm"
            >
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center">
             <a href="#" className="text-sm text-cyan-700 hover:underline">Return to Menu</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcf9f2] text-[#1e3c50] font-sans flex flex-col">
      {/* Header */}
      <header className="bg-[#1e3c50] text-[#fcf9f2] py-4 px-6 shadow-md flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <a href="#" className="hover:bg-white/10 p-2 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </a>
          <h1 className="font-serif text-2xl font-bold">Menu Administration</h1>
        </div>
        <div className="flex items-center gap-3">
          {saveMessage && <span className="text-[#aaddcc] font-medium text-sm">{saveMessage}</span>}
          <button
            onClick={resetToDefault}
            className="flex items-center gap-2 px-3 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-100 rounded-lg text-sm transition-colors"
          >
            <RotateCcw size={16} />
            <span className="hidden sm:inline">Reset Defaults</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-[#aaddcc] hover:bg-[#92cbb9] text-[#1e3c50] font-semibold rounded-lg text-sm transition-colors shadow-sm"
          >
            <Save size={16} />
            <span className="hidden sm:inline">Save Changes</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar container */}
        <aside className="w-1/3 max-w-[280px] bg-white border-r border-[#1e3c50]/10 overflow-y-auto flex flex-col p-4 shadow-inner">
          <h2 className="font-semibold text-lg mb-4 text-cyan-900">Sections</h2>
          <div className="flex flex-col gap-2 flex-1">
            {Object.entries(localData as Record<string, any>).map(([key, section]: [string, any]) => (
              <div key={key} className="flex group">
                <button
                  onClick={() => setActiveKey(key)}
                  className={`flex-1 text-left px-4 py-3 rounded-l-lg truncate transition-colors text-sm font-medium ${
                    activeKey === key
                      ? "bg-[#1e3c50] text-white"
                      : "bg-[#f4f7f9] hover:bg-[#e9eff3] text-cyan-900"
                  }`}
                >
                  {section.title || "Untitled Section"}
                </button>
                <button
                  onClick={() => handleDeleteSection(key)}
                  className={`px-3 py-3 rounded-r-lg transition-colors ${
                    activeKey === key
                      ? "bg-[#1e3c50] text-red-300 hover:text-red-100"
                      : "bg-[#f4f7f9] hover:bg-red-100 text-red-500"
                  }`}
                  title="Delete Section"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={handleAddSection}
            className="mt-6 flex items-center justify-center gap-2 w-full py-3 border-2 border-dashed border-cyan-700/30 hover:border-cyan-700 text-cyan-800 rounded-lg font-medium transition-colors"
          >
            <Plus size={18} />
            Add Section
          </button>
        </aside>

        {/* Editor container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#fcf9f2]">
          {activeSection ? (
            <div className="max-w-3xl mx-auto space-y-8">
              {/* Section Details */}
              <section className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-800/10 mb-8">
                <h3 className="font-serif text-xl font-semibold mb-6 pb-2 border-b border-cyan-800/10">
                  Section Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-cyan-900/70 mb-1">Title (Fr)</label>
                    <input
                      type="text"
                      value={activeSection.title}
                      onChange={(e) => updateSectionField("title", e.target.value)}
                      className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#1e3c50] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cyan-900/70 mb-1">Title (Ar)</label>
                    <input
                      type="text"
                      dir="rtl"
                      value={activeSection.titleAr || ""}
                      onChange={(e) => updateSectionField("titleAr", e.target.value)}
                      className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#1e3c50] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cyan-900/70 mb-1">Subtitle (Fr)</label>
                    <input
                      type="text"
                      value={activeSection.subtitle || ""}
                      onChange={(e) => updateSectionField("subtitle", e.target.value)}
                      className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#1e3c50] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cyan-900/70 mb-1">Subtitle (Ar)</label>
                    <input
                      type="text"
                      dir="rtl"
                      value={activeSection.subtitleAr || ""}
                      onChange={(e) => updateSectionField("subtitleAr", e.target.value)}
                      className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#1e3c50] outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Items Details */}
              <section className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-serif text-xl font-semibold">Menu Items</h3>
                  <button
                    onClick={handleAddItem}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-[#1e3c50] text-[#1e3c50] hover:bg-[#1e3c50] hover:text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    <Plus size={16} />
                    Add Item
                  </button>
                </div>

                {activeSection.items.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-cyan-800/20 text-cyan-800/50">
                    No items in this section yet.
                  </div>
                ) : (
                  activeSection.items.map((item, index) => (
                    <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-cyan-800/10 flex flex-col gap-4 relative group">
                      <button
                        onClick={() => deleteItem(index)}
                        className="absolute top-4 right-4 text-cyan-800/30 hover:text-red-500 transition-colors bg-white/80 rounded"
                        title="Delete Item"
                      >
                        <Trash2 size={20} />
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_120px] gap-4 pr-8">
                        <div>
                          <input
                            type="text"
                            placeholder="Name (Fr)"
                            value={item.name}
                            onChange={(e) => updateItem(index, "name", e.target.value)}
                            className="w-full bg-transparent border-b border-cyan-800/20 px-2 py-1 focus:border-[#1e3c50] outline-none font-medium"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            dir="rtl"
                            placeholder="Name (Ar)"
                            value={item.nameAr || ""}
                            onChange={(e) => updateItem(index, "nameAr", e.target.value)}
                            className="w-full bg-transparent border-b border-cyan-800/20 px-2 py-1 focus:border-[#1e3c50] outline-none font-medium text-cyan-800"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="Price"
                            value={item.price}
                            onChange={(e) => updateItem(index, "price", e.target.value)}
                            className="w-full bg-transparent border-b border-cyan-800/20 px-2 py-1 focus:border-[#1e3c50] outline-none font-semibold text-teal-700 font-sans text-right"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                        <textarea
                          placeholder="Description (Fr) - Optional"
                          rows={2}
                          value={item.description || ""}
                          onChange={(e) => updateItem(index, "description", e.target.value)}
                          className="w-full bg-[#fcf9f2]/50 border border-cyan-800/10 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#1e3c50] outline-none resize-none"
                        />
                        <textarea
                          dir="rtl"
                          placeholder="Description (Ar) - Optional"
                          rows={2}
                          value={item.descriptionAr || ""}
                          onChange={(e) => updateItem(index, "descriptionAr", e.target.value)}
                          className="w-full bg-[#fcf9f2]/50 border border-cyan-800/10 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#1e3c50] outline-none resize-none"
                        />
                      </div>
                    </div>
                  ))
                )}
                
                {activeSection.items.length > 0 && (
                   <button
                    onClick={handleAddItem}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-white/50 border-2 border-dashed border-cyan-700/20 hover:border-cyan-700/50 hover:bg-white text-cyan-800 rounded-2xl font-medium transition-colors"
                  >
                    <Plus size={18} />
                    Add Another Item
                  </button>
                )}
              </section>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-cyan-800/50">
              <p>Select a section from the sidebar or create a new one.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
