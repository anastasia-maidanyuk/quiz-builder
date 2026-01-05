export const theme = {
  layout: {
    container: "max-w-5xl mx-auto py-10 px-4 min-h-screen",
    header: "flex justify-between items-center mb-8",
    title: "text-3xl font-bold text-slate-800 flex items-center gap-2",
    subtitle: "text-slate-500 mt-1",
    grid: "grid grid-cols-1 md:grid-cols-2 gap-4",
  },

  card: {
    base: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm",
    hoverable: "block bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition group relative",
    header: "flex justify-between items-start",
    title: "text-lg font-bold text-slate-800 mb-2 transition",
    meta: "flex items-center gap-4 text-sm text-slate-500",
  },

  form: {
    input: "w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition",
    select: "w-full p-2 border border-slate-300 rounded-lg bg-slate-50",
    label: "block text-sm font-medium text-slate-700 mb-1",
    optionBox: "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
  },

  button: {
    primary: "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed",
    danger: "flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium transition",
    icon: "p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition z-10",
    back: "inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 font-medium transition",
    dashed: "w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-600 font-medium transition",
  },

  state: {
    loading: "min-h-screen flex items-center justify-center text-blue-600",
    error: "bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200",
    empty: "bg-white border border-slate-200 rounded-xl p-12 text-center shadow-sm",
    activeOption: "bg-blue-50 border-blue-500 text-blue-700",
    inactiveOption: "bg-white border-slate-200 hover:border-blue-300 text-slate-700",
  }
};